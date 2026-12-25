use std::cell::RefCell;
use std::f64::consts::PI;
use std::rc::Rc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Arc;

use leptos::html;
use leptos::prelude::*;
use wasm_bindgen::JsCast;
use web_sys::{CanvasRenderingContext2d, HtmlCanvasElement, MouseEvent};

type Vec3 = [f64; 3];
type Edge = [usize; 2];

struct GeometryData {
    vertices: Vec<Vec3>,
    edges: Vec<Edge>,
    accent_vertices: usize,
}

struct SpawnedObject {
    is_left: bool,
    top_ratio: f64,
    dist_from_center_px: f64,
    scale: f64,
    rot_speed_x: f64,
    rot_speed_y: f64,
    rot_speed_z: f64,
    init_ax: f64,
    init_ay: f64,
    init_az: f64,
    phase: f64,
    geometry: GeometryData,
}

fn rand() -> f64 {
    js_sys::Math::random()
}

fn normalize_geometry(mut geo: GeometryData) -> GeometryData {
    let mut max_r = 0.0_f64;
    for [x, y, z] in &geo.vertices {
        let r = (x * x + y * y + z * z).sqrt();
        if r > max_r {
            max_r = r;
        }
    }
    let scale = if max_r > 0.0 { 1.0 / max_r } else { 1.0 };
    for v in &mut geo.vertices {
        v[0] *= scale;
        v[1] *= scale;
        v[2] *= scale;
    }
    geo
}

fn rotate_3d(p: Vec3, ax: f64, ay: f64, az: f64) -> Vec3 {
    let [mut x, mut y, mut z] = p;

    let (sin_x, cos_x) = ax.sin_cos();
    let y1 = y * cos_x - z * sin_x;
    let z1 = y * sin_x + z * cos_x;
    y = y1;
    z = z1;

    let (sin_y, cos_y) = ay.sin_cos();
    let x2 = x * cos_y + z * sin_y;
    let z2 = -x * sin_y + z * cos_y;
    x = x2;
    z = z2;

    let (sin_z, cos_z) = az.sin_cos();
    let x3 = x * cos_z - y * sin_z;
    let y3 = x * sin_z + y * cos_z;

    [x3, y3, z]
}

struct Projected {
    x: f64,
    y: f64,
    z: f64,
    is_accent: bool,
}

fn project_at(p: Vec3, cx: f64, cy: f64, scale: f64, fov: f64, is_accent: bool) -> Projected {
    let [x, y, z] = p;
    let distance = (fov - z).max(1.5);
    let factor = (scale * fov) / distance;
    Projected {
        x: cx + x * factor,
        y: cy + y * factor,
        z,
        is_accent,
    }
}

fn create_icosahedron() -> GeometryData {
    let phi = (1.0 + 5.0_f64.sqrt()) / 2.0;
    let norm = (1.0 + phi * phi).sqrt();
    let a = 1.0 / norm;
    let b = phi / norm;

    let vertices = vec![
        [-a, b, 0.0],
        [a, b, 0.0],
        [-a, -b, 0.0],
        [a, -b, 0.0],
        [0.0, -a, b],
        [0.0, a, b],
        [0.0, -a, -b],
        [0.0, a, -b],
        [b, 0.0, -a],
        [b, 0.0, a],
        [-b, 0.0, -a],
        [-b, 0.0, a],
    ];
    let mut edges = Vec::new();
    for i in 0..vertices.len() {
        for j in (i + 1)..vertices.len() {
            let dx = vertices[i][0] - vertices[j][0];
            let dy = vertices[i][1] - vertices[j][1];
            let dz = vertices[i][2] - vertices[j][2];
            if (dx * dx + dy * dy + dz * dz).sqrt() < 1.15 {
                edges.push([i, j]);
            }
        }
    }
    normalize_geometry(GeometryData {
        vertices,
        edges,
        accent_vertices: 4,
    })
}

fn create_tesseract() -> GeometryData {
    let mut vertices = Vec::new();
    for r in [0.48_f64, 1.0_f64] {
        for x in [-r, r] {
            for y in [-r, r] {
                for z in [-r, r] {
                    vertices.push([x, y, z]);
                }
            }
        }
    }
    let mut edges = Vec::new();
    for offset in [0usize, 8usize] {
        for i in 0..8usize {
            for j in (i + 1)..8usize {
                let diff = i ^ j;
                if diff == 1 || diff == 2 || diff == 4 {
                    edges.push([offset + i, offset + j]);
                }
            }
        }
    }
    for i in 0..8usize {
        edges.push([i, i + 8]);
    }
    normalize_geometry(GeometryData {
        vertices,
        edges,
        accent_vertices: 8,
    })
}

fn create_merkaba() -> GeometryData {
    let s = 1.0;
    let vertices = vec![
        [s, s, s],
        [s, -s, -s],
        [-s, s, -s],
        [-s, -s, s],
        [-s, -s, -s],
        [-s, s, s],
        [s, -s, s],
        [s, s, -s],
    ];
    let edges = vec![
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 2],
        [1, 3],
        [2, 3],
        [4, 5],
        [4, 6],
        [4, 7],
        [5, 6],
        [5, 7],
        [6, 7],
    ];
    normalize_geometry(GeometryData {
        vertices,
        edges,
        accent_vertices: 4,
    })
}

fn create_dual_octahedron() -> GeometryData {
    let r1 = 1.0;
    let r2 = 0.5;
    let vertices = vec![
        [r2, 0.0, 0.0],
        [-r2, 0.0, 0.0],
        [0.0, r2, 0.0],
        [0.0, -r2, 0.0],
        [0.0, 0.0, r2],
        [0.0, 0.0, -r2],
        [r1, 0.0, 0.0],
        [-r1, 0.0, 0.0],
        [0.0, r1, 0.0],
        [0.0, -r1, 0.0],
        [0.0, 0.0, r1],
        [0.0, 0.0, -r1],
    ];
    let mut edges = Vec::new();
    for o in [0usize, 6usize] {
        edges.extend_from_slice(&[
            [o, o + 2],
            [o, o + 3],
            [o, o + 4],
            [o, o + 5],
            [o + 1, o + 2],
            [o + 1, o + 3],
            [o + 1, o + 4],
            [o + 1, o + 5],
            [o + 2, o + 4],
            [o + 4, o + 3],
            [o + 3, o + 5],
            [o + 5, o + 2],
        ]);
    }
    for i in 0..6usize {
        edges.push([i, i + 6]);
    }
    normalize_geometry(GeometryData {
        vertices,
        edges,
        accent_vertices: 6,
    })
}

fn create_hex_bipyramid() -> GeometryData {
    let mut vertices = vec![[0.0, 1.0, 0.0], [0.0, -1.0, 0.0]];
    let ring_count = 6usize;
    let radius = 0.72;
    for i in 0..ring_count {
        let angle = (i as f64 / ring_count as f64) * PI * 2.0;
        vertices.push([angle.cos() * radius, 0.0, angle.sin() * radius]);
    }
    let mut edges = vec![[0, 1]];
    for i in 0..ring_count {
        let curr = 2 + i;
        let next = 2 + ((i + 1) % ring_count);
        edges.push([curr, next]);
        edges.push([0, curr]);
        edges.push([1, curr]);
    }
    normalize_geometry(GeometryData {
        vertices,
        edges,
        accent_vertices: 2,
    })
}

fn create_torus_lattice() -> GeometryData {
    let mut vertices = Vec::new();
    let mut edges = Vec::new();
    let major_segs = 10usize;
    let minor_segs = 6usize;
    let big_r = 0.68;
    let small_r = 0.3;

    for i in 0..major_segs {
        let u = (i as f64 / major_segs as f64) * PI * 2.0;
        for j in 0..minor_segs {
            let v = (j as f64 / minor_segs as f64) * PI * 2.0;
            let x = (big_r + small_r * v.cos()) * u.cos();
            let y = (big_r + small_r * v.cos()) * u.sin();
            let z = small_r * v.sin();
            vertices.push([x, y, z]);
        }
    }
    for i in 0..major_segs {
        let next_i = (i + 1) % major_segs;
        for j in 0..minor_segs {
            let next_j = (j + 1) % minor_segs;
            let curr = i * minor_segs + j;
            edges.push([curr, i * minor_segs + next_j]);
            edges.push([curr, next_i * minor_segs + j]);
        }
    }
    normalize_geometry(GeometryData {
        vertices,
        edges,
        accent_vertices: 12,
    })
}

#[derive(Default)]
struct MotionState {
    time: f64,
    target_mouse_x: f64,
    target_mouse_y: f64,
    smooth_mouse_x: f64,
    smooth_mouse_y: f64,
    scroll_offset: f64,
}

#[component]
pub fn Sideline3D() -> impl IntoView {
    let canvas_ref = NodeRef::<html::Canvas>::new();

    Effect::new(move |_| {
        let mut generators: Vec<fn() -> GeometryData> = vec![
            create_icosahedron,
            create_tesseract,
            create_merkaba,
            create_dual_octahedron,
            create_hex_bipyramid,
            create_torus_lattice,
        ];

        for i in (1..generators.len()).rev() {
            let j = (rand() * (i + 1) as f64) as usize;
            generators.swap(i, j.min(i));
        }

        let left_tops = [0.18 + rand() * 0.22, 0.58 + rand() * 0.24];
        let right_tops = [0.20 + rand() * 0.22, 0.56 + rand() * 0.26];

        let mut objects = Vec::with_capacity(4);
        let mut idx = 0usize;

        for (is_left, tops) in [(true, left_tops), (false, right_tops)] {
            for top_ratio in tops {
                let sign_x = if rand() > 0.5 { 1.0 } else { -1.0 };
                let sign_y = if rand() > 0.5 { 1.0 } else { -1.0 };
                let sign_z = if rand() > 0.5 { 1.0 } else { -1.0 };
                objects.push(SpawnedObject {
                    is_left,
                    top_ratio,
                    dist_from_center_px: (440.0 + rand() * 65.0).floor(),
                    scale: 52.0 + rand() * 16.0,
                    rot_speed_x: (rand() * 0.55 + 0.35) * sign_x,
                    rot_speed_y: (rand() * 0.75 + 0.45) * sign_y,
                    rot_speed_z: (rand() * 0.4 + 0.2) * sign_z,
                    init_ax: rand() * PI * 2.0,
                    init_ay: rand() * PI * 2.0,
                    init_az: rand() * PI * 2.0,
                    phase: rand() * PI * 2.0,
                    geometry: generators[idx % generators.len()](),
                });
                idx += 1;
            }
        }

        let active = Arc::new(AtomicBool::new(true));
        let state = Rc::new(RefCell::new(MotionState::default()));

        let mouse_state = Rc::clone(&state);
        let _mouse_handle = window_event_listener(leptos::ev::mousemove, move |e: MouseEvent| {
            if let Some(win) = web_sys::window() {
                let vw = win
                    .inner_width()
                    .ok()
                    .and_then(|v| v.as_f64())
                    .unwrap_or(1280.0);
                let vh = win
                    .inner_height()
                    .ok()
                    .and_then(|v| v.as_f64())
                    .unwrap_or(720.0);
                let mut st = mouse_state.borrow_mut();
                st.target_mouse_x = (e.client_x() as f64 / vw - 0.5) * 1.15;
                st.target_mouse_y = (e.client_y() as f64 / vh - 0.5) * 1.15;
            }
        });

        let scroll_state = Rc::clone(&state);
        let _scroll_handle = window_event_listener(leptos::ev::scroll, move |_| {
            if let Some(win) = web_sys::window() {
                let sy = win.scroll_y().unwrap_or(0.0);
                scroll_state.borrow_mut().scroll_offset = sy * 0.0028;
            }
        });

        let objects = Rc::new(objects);
        let anim_state = Rc::clone(&state);
        let anim_active = Arc::clone(&active);
        let cleanup_active = Arc::clone(&active);

        fn schedule_frame(
            canvas_ref: NodeRef<html::Canvas>,
            objects: Rc<Vec<SpawnedObject>>,
            state: Rc<RefCell<MotionState>>,
            active: Arc<AtomicBool>,
        ) {
            if !active.load(Ordering::Relaxed) {
                return;
            }
            request_animation_frame(move || {
                if !active.load(Ordering::Relaxed) {
                    return;
                }
                draw_frame(canvas_ref, &objects, &state);
                schedule_frame(canvas_ref, objects, state, active);
            });
        }

        schedule_frame(canvas_ref, objects, anim_state, anim_active);
        on_cleanup(move || {
            cleanup_active.store(false, Ordering::Relaxed);
        });
    });

    view! {
        <canvas
            node_ref=canvas_ref
            aria-hidden="true"
            class="hidden lg:block fixed inset-0 w-screen h-screen pointer-events-none select-none z-0"
        />
    }
}

fn draw_frame(
    canvas_ref: NodeRef<html::Canvas>,
    objects: &[SpawnedObject],
    state: &RefCell<MotionState>,
) {
    let Some(canvas): Option<HtmlCanvasElement> = canvas_ref.try_get_untracked().flatten() else {
        return;
    };
    let Some(win) = web_sys::window() else {
        return;
    };
    let Ok(Some(ctx_obj)) = canvas.get_context("2d") else {
        return;
    };
    let Ok(ctx) = ctx_obj.dyn_into::<CanvasRenderingContext2d>() else {
        return;
    };

    let dpr = win.device_pixel_ratio().min(2.0);
    let vw = win
        .inner_width()
        .ok()
        .and_then(|v| v.as_f64())
        .unwrap_or(1280.0);
    let vh = win
        .inner_height()
        .ok()
        .and_then(|v| v.as_f64())
        .unwrap_or(720.0);

    let target_w = (vw * dpr) as u32;
    let target_h = (vh * dpr) as u32;
    if canvas.width() != target_w || canvas.height() != target_h {
        canvas.set_width(target_w);
        canvas.set_height(target_h);
    }

    let _ = ctx.set_transform(dpr, 0.0, 0.0, dpr, 0.0, 0.0);
    ctx.clear_rect(0.0, 0.0, vw, vh);

    let (time, smooth_mx, smooth_my, scroll_offset) = {
        let mut st = state.borrow_mut();
        st.time += 0.008;
        st.smooth_mouse_x += (st.target_mouse_x - st.smooth_mouse_x) * 0.06;
        st.smooth_mouse_y += (st.target_mouse_y - st.smooth_mouse_y) * 0.06;
        (
            st.time,
            st.smooth_mouse_x,
            st.smooth_mouse_y,
            st.scroll_offset,
        )
    };

    let center_x = vw / 2.0;

    for obj in objects {
        let raw_offset = obj.dist_from_center_px.min(center_x - 95.0);
        let cx = if obj.is_left {
            center_x - raw_offset
        } else {
            center_x + raw_offset
        };
        // Subtle vertical levitation + breathing scale
        let bob = (time * 1.4 + obj.phase).sin() * 5.0;
        let cy = vh * obj.top_ratio + bob;
        let live_scale = obj.scale * (1.0 + 0.04 * (time * 1.1 + obj.phase).cos());

        let ax = obj.init_ax + time * obj.rot_speed_x + smooth_my + scroll_offset;
        let ay = obj.init_ay + time * obj.rot_speed_y + smooth_mx + scroll_offset * 0.7;
        let az = obj.init_az + time * obj.rot_speed_z;

        let projected: Vec<Projected> = obj
            .geometry
            .vertices
            .iter()
            .enumerate()
            .map(|(i, &v)| {
                let is_accent = i < obj.geometry.accent_vertices;
                let rotated = rotate_3d(v, ax, ay, az);
                project_at(rotated, cx, cy, live_scale, 4.5, is_accent)
            })
            .collect();

        let mut sorted_edges: Vec<(usize, usize, f64, bool)> = obj
            .geometry
            .edges
            .iter()
            .map(|&[i, j]| {
                let z_avg = (projected[i].z + projected[j].z) / 2.0;
                let is_accent = projected[i].is_accent && projected[j].is_accent;
                (i, j, z_avg, is_accent)
            })
            .collect();
        sorted_edges.sort_by(|a, b| a.2.total_cmp(&b.2));

        for (i, j, z_avg, is_accent) in sorted_edges {
            let p1 = &projected[i];
            let p2 = &projected[j];
            let depth_alpha = ((z_avg + 1.1) / 2.1).clamp(0.18, 0.88);

            ctx.begin_path();
            ctx.move_to(p1.x, p1.y);
            ctx.line_to(p2.x, p2.y);

            if is_accent {
                ctx.set_stroke_style_str(&format!("rgba(154, 107, 16, {:.3})", depth_alpha * 0.9));
                ctx.set_line_width(1.3);
            } else {
                ctx.set_stroke_style_str(&format!("rgba(24, 24, 22, {:.3})", depth_alpha * 0.8));
                ctx.set_line_width(if depth_alpha > 0.5 { 1.15 } else { 0.75 });
            }
            ctx.stroke();
        }

        for pt in &projected {
            let depth_alpha = ((pt.z + 1.1) / 2.1).clamp(0.25, 0.95);
            ctx.begin_path();
            let _ = ctx.arc(
                pt.x,
                pt.y,
                if pt.is_accent { 2.1 } else { 1.5 },
                0.0,
                PI * 2.0,
            );
            let fill = if pt.is_accent {
                format!("rgba(154, 107, 16, {depth_alpha:.3})")
            } else {
                format!("rgba(24, 24, 22, {depth_alpha:.3})")
            };
            ctx.set_fill_style_str(&fill);
            ctx.fill();
        }
    }
}
