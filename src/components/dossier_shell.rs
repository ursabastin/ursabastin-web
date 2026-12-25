use std::cell::RefCell;
use std::rc::Rc;
use std::time::Duration;

use leptos::prelude::*;
use leptos_router::components::A;
use leptos_router::hooks::use_location;
use web_sys::{AudioContext, MouseEvent, OscillatorType};

use crate::components::icons::{
    IconArrowUpRight, IconCheck, IconCopy, IconMail, IconVolume2, IconVolumeX,
};
use crate::components::sideline_3d::Sideline3D;
use crate::data::media::{GITHUB_URL, INSTAGRAM_URL, LINE_ITEM_URL};

const TAGGED_RECIPIENT: &str = "ursabastin+site@gmail.com";
const DISPLAY_EMAIL: &str = "ursabastin@gmail.com";
const EMAIL_SUBJECT: &str = "[URSABASTIN.ME // INQUIRY] — Direct Signal";
const EMAIL_BODY: &str = "// ORIGIN: ursabastin.me\n// FILTER TAG: #URSABASTIN-WEB\n----------------------------------------\n\nMessage:\n\n\n----------------------------------------\nName / Organization: \nTopic (Line Item Media / Systems / Collaboration / General): ";

const NAV_ITEMS: &[(&str, &str, &str)] = &[
    ("00", "OVERVIEW", "/"),
    ("01", "MEDIA", "/media"),
    ("02", "SYSTEMS", "/systems"),
    ("03", "PROOF", "/proof"),
    ("04", "JOURNAL", "/journal"),
];

fn format_ist_now() -> String {
    let ms = js_sys::Date::now();
    // IST = UTC + 5 hours 30 minutes (19,800,000 ms)
    let ist = js_sys::Date::new(&wasm_bindgen::JsValue::from_f64(ms + 19_800_000.0));
    let h = ist.get_utc_hours();
    let m = ist.get_utc_minutes();
    let s = ist.get_utc_seconds();
    format!("{h:02}:{m:02}:{s:02}")
}

fn current_year() -> u32 {
    js_sys::Date::new_0().get_full_year()
}

fn play_tick_sound(
    ctx_cell: &Rc<RefCell<Option<AudioContext>>>,
    enabled: bool,
    freq: f32,
    gain_level: f32,
) {
    if !enabled {
        return;
    }
    let mut guard = ctx_cell.borrow_mut();
    if guard.is_none() {
        *guard = AudioContext::new().ok();
    }
    let Some(ctx) = guard.as_ref() else {
        return;
    };
    let _ = ctx.resume();
    let now = ctx.current_time();
    if let (Ok(osc), Ok(gain)) = (ctx.create_oscillator(), ctx.create_gain()) {
        osc.set_type(OscillatorType::Triangle);
        let _ = osc.frequency().set_value_at_time(freq, now);
        let _ = osc
            .frequency()
            .exponential_ramp_to_value_at_time(freq * 0.45, now + 0.025);

        let _ = gain.gain().set_value_at_time(gain_level, now);
        let _ = gain
            .gain()
            .exponential_ramp_to_value_at_time(0.0008, now + 0.025);

        let _ = osc.connect_with_audio_node(&gain);
        let _ = gain.connect_with_audio_node(&ctx.destination());
        let _ = osc.start_with_when(now);
        let _ = osc.stop_with_when(now + 0.028);
    }
}

#[component]
pub fn DossierShell(children: Children) -> impl IntoView {
    let location = use_location();
    let (ist_time, set_ist_time) = signal(format_ist_now());
    let (audio_enabled, set_audio_enabled) = signal(true);
    let (copied_email, set_copied_email) = signal(false);
    let audio_ctx: Rc<RefCell<Option<AudioContext>>> = Rc::new(RefCell::new(None));

    // Restore audio preference from localStorage
    Effect::new(move |_| {
        if let Some(win) = web_sys::window() {
            if let Ok(Some(storage)) = win.local_storage() {
                if let Ok(Some(saved)) = storage.get_item("ursabastin-sfx") {
                    set_audio_enabled.set(saved == "true");
                }
            }
        }
    });

    // 1-second IST clock interval
    Effect::new(move |_| {
        if let Ok(handle) = set_interval_with_handle(
            move || {
                let _ = set_ist_time.try_set(format_ist_now());
            },
            Duration::from_secs(1),
        ) {
            on_cleanup(move || handle.clear());
        }
    });

    let toggle_ctx = Rc::clone(&audio_ctx);
    let toggle_audio = move |_| {
        let next = !audio_enabled.try_get_untracked().unwrap_or(false);
        let _ = set_audio_enabled.try_set(next);
        if let Some(win) = web_sys::window() {
            if let Ok(Some(storage)) = win.local_storage() {
                let _ = storage.set_item("ursabastin-sfx", if next { "true" } else { "false" });
            }
        }
        if next {
            play_tick_sound(&toggle_ctx, true, 520.0, 0.06);
        }
    };

    let email_ctx = Rc::clone(&audio_ctx);
    let handle_direct_email = move |e: MouseEvent| {
        e.prevent_default();
        play_tick_sound(
            &email_ctx,
            audio_enabled.try_get_untracked().unwrap_or(false),
            460.0,
            0.05,
        );

        let encoded_to: String = js_sys::encode_uri_component(TAGGED_RECIPIENT).into();
        let encoded_subject: String = js_sys::encode_uri_component(EMAIL_SUBJECT).into();
        let encoded_body: String = js_sys::encode_uri_component(EMAIL_BODY).into();

        if let Some(win) = web_sys::window() {
            let ua = win
                .navigator()
                .user_agent()
                .unwrap_or_default()
                .to_lowercase();
            let is_mobile = ["android", "iphone", "ipad", "ipod", "mobile"]
                .iter()
                .any(|k| ua.contains(k));

            if is_mobile {
                let mailto = format!(
                    "mailto:{TAGGED_RECIPIENT}?subject={encoded_subject}&body={encoded_body}"
                );
                let _ = win.location().set_href(&mailto);
            } else {
                let gmail_url = format!(
                    "https://mail.google.com/mail/?view=cm&fs=1&to={encoded_to}&su={encoded_subject}&body={encoded_body}"
                );
                let _ = win.open_with_url_and_target_and_features(
                    &gmail_url,
                    "_blank",
                    "noopener,noreferrer",
                );
            }
        }
    };

    let copy_ctx = Rc::clone(&audio_ctx);
    let handle_copy_email = move |_| {
        play_tick_sound(
            &copy_ctx,
            audio_enabled.try_get_untracked().unwrap_or(false),
            480.0,
            0.05,
        );
        if let Some(win) = web_sys::window() {
            let _ = win.navigator().clipboard().write_text(DISPLAY_EMAIL);
            let _ = set_copied_email.try_set(true);
            set_timeout(
                move || {
                    let _ = set_copied_email.try_set(false);
                },
                Duration::from_secs(2),
            );
        }
    };

    let mailto_href = {
        let s: String = js_sys::encode_uri_component(EMAIL_SUBJECT).into();
        let b: String = js_sys::encode_uri_component(EMAIL_BODY).into();
        format!("mailto:{TAGGED_RECIPIENT}?subject={s}&body={b}")
    };

    let brand_ctx = Rc::clone(&audio_ctx);
    let ext_ctx_yt = Rc::clone(&audio_ctx);
    let ext_ctx_ig = Rc::clone(&audio_ctx);
    let ext_ctx_gh = Rc::clone(&audio_ctx);
    let year = current_year();

    view! {
        <div class="relative min-h-screen w-full bg-noir-bg text-noir-bone font-mono flex flex-col justify-between selection:bg-noir-bone selection:text-noir-bg overflow-x-hidden">
            // Subtle Light Paper Grid & Texture
            <div class="fixed inset-0 bg-noir-grid pointer-events-none z-0" />
            <div class="fixed inset-0 noir-grain pointer-events-none z-0" />

            // Desktop-Only 3D Sideline Geometric Projections
            <Sideline3D />

            // Main Frame
            <div class="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-14 sm:pb-16 flex-1 flex flex-col">
                // Top Bar
                <header class="pb-5 sm:pb-6 border-b border-noir-border animate-fade-up">
                    <div class="flex items-center justify-between gap-2 sm:gap-4">
                        <A
                            href="/"
                            on:click=move |_| {
                                play_tick_sound(
                                    &brand_ctx,
                                    audio_enabled.try_get_untracked().unwrap_or(false),
                                    380.0,
                                    0.04,
                                );
                            }
                            attr:class="group inline-flex items-center space-x-2.5 sm:space-x-3 min-w-0 focus:outline-none"
                        >
                            <div class="relative w-8 h-8 shrink-0 rounded-sm overflow-hidden border border-noir-border group-hover:border-noir-bone transition-colors bg-noir-surface">
                                <img
                                    src="/ursabastin-pfp.png"
                                    alt="Ursabastin Logo"
                                    width="32"
                                    height="32"
                                    class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div class="flex flex-col min-w-0">
                                <div class="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                                    <span class="font-display font-bold text-sm leading-none tracking-widest text-noir-bone group-hover:text-noir-ochre transition-colors">
                                        "URSABASTIN"
                                    </span>
                                    <span class="font-mono text-[10px] leading-none tracking-wider text-noir-ash font-normal whitespace-nowrap">
                                        "also sabios"
                                    </span>
                                </div>
                                <span class="text-[9px] sm:text-[10px] text-noir-dim tracking-wider mt-1 truncate">
                                    "SYSTEMS • LINE ITEM MEDIA • VERIFIED PROOF"
                                </span>
                            </div>
                        </A>

                        // Telemetry & Audio
                        <div class="flex items-center space-x-2 sm:space-x-3 text-[11px] text-noir-ash shrink-0">
                            <div class="hidden sm:flex items-center space-x-2 px-2.5 py-1 bg-noir-surface border border-noir-border">
                                <span class="w-1.5 h-1.5 rounded-full bg-noir-ochre animate-beacon" />
                                <span class="tracking-wider">"IST"</span>
                                <span class="text-noir-dim">"•"</span>
                                <span class="tabular-nums text-noir-bone">{move || ist_time.get()}</span>
                            </div>

                            <button
                                type="button"
                                on:click=toggle_audio
                                title=move || {
                                    if audio_enabled.get() {
                                        "Mute Tactile Ticks"
                                    } else {
                                        "Enable Tactile Ticks"
                                    }
                                }
                                class=move || {
                                    if audio_enabled.get() {
                                        "px-2.5 py-1.5 sm:px-2 sm:py-1 border text-[10px] tracking-wider flex items-center space-x-1 transition-colors shrink-0 bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone hover:text-noir-bone cursor-pointer"
                                    } else {
                                        "px-2.5 py-1.5 sm:px-2 sm:py-1 border text-[10px] tracking-wider flex items-center space-x-1 transition-colors shrink-0 bg-noir-bg border-noir-border/60 text-noir-dim hover:text-noir-ash cursor-pointer"
                                    }
                                }
                            >
                                <Show
                                    when=move || audio_enabled.get()
                                    fallback=|| view! { <IconVolumeX size=11 /> }
                                >
                                    <IconVolume2 size=11 />
                                </Show>
                                <span>{move || if audio_enabled.get() { "SFX" } else { "MUTE" }}</span>
                            </button>
                        </div>
                    </div>

                    // 5-Section Executive Navigation Index
                    <nav
                        aria-label="Primary Navigation"
                        class="mt-4 sm:mt-5 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-[11px]"
                    >
                        {NAV_ITEMS
                            .iter()
                            .map(|&(num, label, href)| {
                                let hover_ctx = Rc::clone(&audio_ctx);
                                let click_ctx = Rc::clone(&audio_ctx);
                                view! {
                                    <A
                                        href=href
                                        on:mouseenter=move |_| {
                                            play_tick_sound(
                                                &hover_ctx,
                                                audio_enabled.try_get_untracked().unwrap_or(false),
                                                280.0,
                                                0.02,
                                            );
                                        }
                                        on:click=move |_| {
                                            play_tick_sound(
                                                &click_ctx,
                                                audio_enabled.try_get_untracked().unwrap_or(false),
                                                420.0,
                                                0.05,
                                            );
                                        }
                                        attr:class=move || {
                                            let path = location.pathname.get();
                                            let is_active = if href == "/" {
                                                path == "/"
                                            } else {
                                                path.starts_with(href)
                                            };
                                            if is_active {
                                                "inline-flex items-center space-x-1.5 py-1 sm:py-0.5 transition-colors text-noir-bone font-bold border-b-2 border-noir-bone whitespace-nowrap"
                                            } else {
                                                "inline-flex items-center space-x-1.5 py-1 sm:py-0.5 transition-colors text-noir-ash hover:text-noir-bone whitespace-nowrap"
                                            }
                                        }
                                    >
                                        <span class="text-[10px] text-noir-dim">{num}</span>
                                        <span class="tracking-wider">{label}</span>
                                    </A>
                                }
                            })
                            .collect_view()}
                    </nav>
                </header>

                // Page Content
                <main class="py-8 sm:py-10 flex-1">{children()}</main>

                // Institutional Footer
                <footer class="pt-6 border-t border-noir-border space-y-4 text-[11px] text-noir-ash animate-fade-up animate-delay-4">
                    <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                        <div class="grid grid-cols-2 sm:flex items-center gap-2">
                            <a
                                href=mailto_href
                                on:click=handle_direct_email
                                title="Open pre-tagged email in Gmail (Desktop) or Mail app (Mobile)"
                                class="inline-flex items-center justify-center space-x-1.5 px-3 py-2 sm:px-2.5 sm:py-1 bg-noir-bone text-noir-bg font-bold tracking-wider hover:bg-noir-ochre transition-colors whitespace-nowrap"
                            >
                                <IconMail size=12 class="shrink-0" />
                                <span>"DIRECT EMAIL"</span>
                                <IconArrowUpRight size=11 class="shrink-0" />
                            </a>

                            <button
                                type="button"
                                on:click=handle_copy_email
                                title="Copy email address"
                                class="inline-flex items-center justify-center space-x-1.5 px-2.5 py-2 sm:px-2 sm:py-1 bg-noir-surface border border-noir-border text-noir-ash hover:text-noir-bone hover:border-noir-bone transition-colors truncate cursor-pointer"
                            >
                                <Show
                                    when=move || copied_email.get()
                                    fallback=|| view! { <IconCopy size=11 class="shrink-0" /> }
                                >
                                    <IconCheck size=11 class="text-noir-ochre shrink-0" />
                                </Show>
                                <span class="truncate">
                                    {move || if copied_email.get() { "COPIED" } else { DISPLAY_EMAIL }}
                                </span>
                            </button>
                        </div>

                        <div class="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1.5 text-[10px] tracking-wider">
                            <a
                                href=LINE_ITEM_URL
                                target="_blank"
                                rel="noopener noreferrer"
                                on:click=move |_| {
                                    play_tick_sound(
                                        &ext_ctx_yt,
                                        audio_enabled.try_get_untracked().unwrap_or(false),
                                        400.0,
                                        0.04,
                                    );
                                }
                                class="inline-flex items-center space-x-0.5 text-noir-bone font-semibold hover:text-noir-ochre transition-colors"
                            >
                                <span>"LINE ITEM"</span>
                                <IconArrowUpRight size=10 />
                            </a>
                            <span class="text-noir-dim">"/"</span>
                            <a
                                href=INSTAGRAM_URL
                                target="_blank"
                                rel="noopener noreferrer"
                                on:click=move |_| {
                                    play_tick_sound(
                                        &ext_ctx_ig,
                                        audio_enabled.try_get_untracked().unwrap_or(false),
                                        400.0,
                                        0.04,
                                    );
                                }
                                class="inline-flex items-center space-x-0.5 hover:text-noir-bone transition-colors"
                            >
                                <span>"INSTAGRAM"</span>
                                <IconArrowUpRight size=10 />
                            </a>
                            <span class="text-noir-dim">"/"</span>
                            <a
                                href=GITHUB_URL
                                target="_blank"
                                rel="noopener noreferrer"
                                on:click=move |_| {
                                    play_tick_sound(
                                        &ext_ctx_gh,
                                        audio_enabled.try_get_untracked().unwrap_or(false),
                                        400.0,
                                        0.04,
                                    );
                                }
                                class="inline-flex items-center space-x-0.5 hover:text-noir-bone transition-colors"
                            >
                                <span>"GITHUB"</span>
                                <IconArrowUpRight size=10 />
                            </a>
                        </div>
                    </div>

                    <div class="pt-3 border-t border-noir-border/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-noir-dim tracking-wider">
                        <div class="flex items-center space-x-2">
                            <img
                                src="/ursabastin-pfp.png"
                                alt="URSABASTIN Logo"
                                width="16"
                                height="16"
                                class="rounded-sm border border-noir-border shrink-0"
                            />
                            <span class="inline-flex items-baseline gap-1.5">
                                <span class="text-noir-bone font-semibold">"URSABASTIN"</span>
                                <span class="text-[9px] text-noir-dim">"also sabios"</span>
                                <span>{format!("// © {year} • RUST WASM")}</span>
                            </span>
                        </div>

                        <div class="flex items-center space-x-3">
                            <A href="/policies/terms" attr:class="hover:text-noir-bone transition-colors">
                                "TERMS"
                            </A>
                            <span>"•"</span>
                            <A href="/policies/privacy" attr:class="hover:text-noir-bone transition-colors">
                                "PRIVACY"
                            </A>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    }
}
