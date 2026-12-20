use leptos::prelude::*;

use crate::components::policies_view::{PoliciesView, PolicyTab};

#[component]
pub fn PoliciesAllPage() -> impl IntoView {
    view! { <PoliciesView initial_tab=PolicyTab::All /> }
}

#[component]
pub fn PoliciesPrivacyPage() -> impl IntoView {
    view! { <PoliciesView initial_tab=PolicyTab::Privacy /> }
}

#[component]
pub fn PoliciesTermsPage() -> impl IntoView {
    view! { <PoliciesView initial_tab=PolicyTab::Terms /> }
}
