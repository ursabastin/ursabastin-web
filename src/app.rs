use leptos::prelude::*;
use leptos_router::components::{Route, Router, Routes};
use leptos_router::path;

use crate::pages::home::HomePage;
use crate::pages::policies::{PoliciesAllPage, PoliciesPrivacyPage, PoliciesTermsPage};
use crate::pages::systems::SystemsPage;

#[component]
pub fn App() -> impl IntoView {
    view! {
        <Router>
            <Routes fallback=|| view! { <HomePage /> }>
                <Route path=path!("/") view=HomePage />
                <Route path=path!("/systems") view=SystemsPage />
                <Route path=path!("/policies") view=PoliciesAllPage />
                <Route path=path!("/policies/privacy") view=PoliciesPrivacyPage />
                <Route path=path!("/policies/terms") view=PoliciesTermsPage />
            </Routes>
        </Router>
    }
}
