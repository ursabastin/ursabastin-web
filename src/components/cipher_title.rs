use leptos::prelude::*;
use std::time::Duration;

const CIPHER_POOL: &[&str] = &["▓", "▒", "░", "█", "◆", "◊", "Δ", "⌁", "§", "¤", "✕"];

#[component]
pub fn CipherTitle(
    pattern: &'static str,
    #[prop(default = "")] class: &'static str,
) -> impl IntoView {
    let initial: Vec<String> = pattern
        .chars()
        .enumerate()
        .map(|(idx, ch)| {
            if ch == '*' {
                CIPHER_POOL[idx % CIPHER_POOL.len()].to_string()
            } else {
                ch.to_string()
            }
        })
        .collect();

    let (glyphs, set_glyphs) = signal(initial);
    let (is_hovered, set_is_hovered) = signal(false);

    Effect::new(move |_| {
        let interval_ms = if is_hovered.get() { 75 } else { 420 };
        if let Ok(handle) = set_interval_with_handle(
            move || {
                let next: Vec<String> = pattern
                    .chars()
                    .map(|ch| {
                        if ch != '*' {
                            ch.to_string()
                        } else {
                            let idx = (js_sys::Math::random() * CIPHER_POOL.len() as f64) as usize;
                            CIPHER_POOL[idx.min(CIPHER_POOL.len() - 1)].to_string()
                        }
                    })
                    .collect();
                let _ = set_glyphs.try_set(next);
            },
            Duration::from_millis(interval_ms),
        ) {
            on_cleanup(move || handle.clear());
        }
    });

    let words: Vec<&str> = pattern.split(' ').collect();
    let mut cursor = 0usize;
    let word_entries: Vec<(usize, &str)> = words
        .into_iter()
        .map(|w| {
            let start = cursor;
            cursor += w.chars().count() + 1;
            (start, w)
        })
        .collect();

    view! {
        <>
            <span class=format!("sm:hidden font-display font-bold text-noir-bone tracking-wider {class}")>
                {pattern}
            </span>
            <span
                on:mouseenter=move |_| set_is_hovered.set(true)
                on:mouseleave=move |_| set_is_hovered.set(false)
                title="Project name encrypted prior to formal IP ownership"
                class=format!("hidden sm:inline-flex items-center flex-wrap gap-x-3 gap-y-1.5 cursor-crosshair select-none {class}")
            >
                {word_entries
                    .into_iter()
                    .map(|(word_start, word)| {
                        let chars: Vec<(usize, char)> = word.chars().enumerate().collect();
                        view! {
                            <span class="inline-flex items-center whitespace-nowrap gap-0.5">
                                {chars
                                    .into_iter()
                                    .map(|(c_idx, ch)| {
                                        let global_idx = word_start + c_idx;
                                        if ch == '*' {
                                            view! {
                                                <span class="inline-flex items-center justify-center w-[1.1em] h-[1.2em] bg-noir-bone text-noir-bg font-mono text-[0.72em] font-bold leading-none mx-[1px] shadow-[2px_2px_0px_#9A6B10] transition-transform duration-150 hover:-translate-y-0.5">
                                                    {move || glyphs.get().get(global_idx).cloned().unwrap_or_default()}
                                                </span>
                                            }
                                            .into_any()
                                        } else {
                                            view! {
                                                <span class="font-display font-bold text-noir-bone">
                                                    {ch.to_string()}
                                                </span>
                                            }
                                            .into_any()
                                        }
                                    })
                                    .collect_view()}
                            </span>
                        }
                    })
                    .collect_view()}
            </span>
        </>
    }
}
