use std::cell::Cell;
use std::rc::Rc;

use leptos::html;
use leptos::prelude::*;
use send_wrapper::SendWrapper;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::JsCast;
use web_sys::{HtmlDivElement, HtmlVideoElement, IntersectionObserver, IntersectionObserverInit};

#[component]
pub fn ViewportLoopVideo() -> impl IntoView {
    let frame_ref = NodeRef::<html::Div>::new();
    let video_ref = NodeRef::<html::Video>::new();

    Effect::new(move |_| {
        let is_fully_in_view = Rc::new(Cell::new(false));

        let evaluate_visibility = {
            let is_fully_in_view = Rc::clone(&is_fully_in_view);
            move || {
                let Some(frame): Option<HtmlDivElement> = frame_ref.try_get_untracked().flatten()
                else {
                    return;
                };
                let Some(video): Option<HtmlVideoElement> = video_ref.try_get_untracked().flatten()
                else {
                    return;
                };
                let Some(win) = web_sys::window() else {
                    return;
                };
                let Some(doc) = win.document() else {
                    return;
                };

                if doc.hidden() {
                    is_fully_in_view.set(false);
                    if !video.paused() {
                        let _ = video.pause();
                    }
                    return;
                }

                let rect = frame.get_bounding_client_rect();
                let vh = win
                    .inner_height()
                    .ok()
                    .and_then(|v| v.as_f64())
                    .unwrap_or(0.0);
                let vw = win
                    .inner_width()
                    .ok()
                    .and_then(|v| v.as_f64())
                    .unwrap_or(0.0);

                let fully_visible = rect.height() > 0.0
                    && rect.width() > 0.0
                    && rect.top() >= 0.0
                    && rect.bottom() <= vh
                    && rect.left() >= 0.0
                    && rect.right() <= vw;

                is_fully_in_view.set(fully_visible);

                if fully_visible {
                    video.set_muted(false);
                    video.set_volume(1.0);
                    if let Ok(promise) = video.play() {
                        let video_fallback = video.clone();
                        let on_err = Closure::once(move |_| {
                            video_fallback.set_muted(true);
                            let _ = video_fallback.play();
                        });
                        let _ = promise.catch(&on_err);
                        on_err.forget();
                    }
                } else if !video.paused() {
                    let _ = video.pause();
                }
            }
        };

        let eval_obs = evaluate_visibility.clone();
        let obs_cb = Closure::<dyn FnMut(js_sys::Array)>::new(move |_entries: js_sys::Array| {
            eval_obs();
        });

        let init = IntersectionObserverInit::new();
        let thresholds = js_sys::Array::new();
        for t in [0.0, 0.25, 0.5, 0.75, 0.95, 0.99, 1.0] {
            thresholds.push(&wasm_bindgen::JsValue::from_f64(t));
        }
        init.set_threshold(&thresholds);

        if let (Some(frame), Ok(observer)) = (
            frame_ref.get_untracked(),
            IntersectionObserver::new_with_options(obs_cb.as_ref().unchecked_ref(), &init),
        ) {
            observer.observe(&frame);
            let observer_cleanup = SendWrapper::new(observer);
            let obs_cb_cleanup = SendWrapper::new(obs_cb);
            on_cleanup(move || {
                observer_cleanup.disconnect();
                drop(obs_cb_cleanup);
            });
        }

        evaluate_visibility();

        let eval_scroll = evaluate_visibility.clone();
        let _scroll = window_event_listener(leptos::ev::scroll, move |_| eval_scroll());

        let eval_resize = evaluate_visibility.clone();
        let _resize = window_event_listener(leptos::ev::resize, move |_| eval_resize());

        let eval_vis = evaluate_visibility;
        let vis_cb = Closure::<dyn FnMut()>::new(eval_vis);
        if let Some(doc) = web_sys::window().and_then(|w| w.document()) {
            let _ = doc.add_event_listener_with_callback(
                "visibilitychange",
                vis_cb.as_ref().unchecked_ref(),
            );
            let doc_cleanup = SendWrapper::new(doc);
            let vis_cb_cleanup = SendWrapper::new(vis_cb);
            on_cleanup(move || {
                let _ = doc_cleanup.remove_event_listener_with_callback(
                    "visibilitychange",
                    vis_cb_cleanup.as_ref().unchecked_ref(),
                );
            });
        }

        let unlock_audio = {
            let is_fully_in_view = Rc::clone(&is_fully_in_view);
            move || {
                if !is_fully_in_view.get() {
                    return;
                }
                if let Some(video) = video_ref.try_get_untracked().flatten() {
                    video.set_muted(false);
                    video.set_volume(1.0);
                    if video.paused() {
                        let _ = video.play();
                    }
                }
            }
        };

        let u1 = unlock_audio.clone();
        let _pd = window_event_listener(leptos::ev::pointerdown, move |_| u1());
        let u2 = unlock_audio.clone();
        let _ts = window_event_listener(leptos::ev::touchstart, move |_| u2());
        let u3 = unlock_audio.clone();
        let _kd = window_event_listener(leptos::ev::keydown, move |_| u3());
        let u4 = unlock_audio;
        let _ck = window_event_listener(leptos::ev::click, move |_| u4());
    });

    view! {
        <div class="pt-2 space-y-2.5">
            <p class="text-xs font-semibold text-noir-bone tracking-wide">
                "Enjoy this."
            </p>

            <div
                node_ref=frame_ref
                on:contextmenu=|e| e.prevent_default()
                class="mx-auto w-full max-w-[380px] border-2 border-noir-bone bg-noir-bg p-2 shadow-sm select-none transition-transform duration-300 hover:scale-[1.01]"
            >
                <div class="relative w-full aspect-square overflow-hidden border border-noir-border bg-noir-card">
                    <video
                        node_ref=video_ref
                        src="/media/enjoy-this.mp4"
                        loop=true
                        playsinline=true
                        preload="auto"
                        controls=false
                        disablepictureinpicture=true
                        controlslist="nodownload nofullscreen noremoteplayback"
                        class="w-full h-full object-cover pointer-events-none select-none"
                    />
                </div>
            </div>
        </div>
    }
}
