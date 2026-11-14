import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { SiteLayout } from "@/app/SiteLayout";
import { Pages } from "@/app/pages";
import { HomePage } from "@/pages/Home";
import { findGuideByLegacySlug, findGuide } from "@/content/guides";

/** /learn/:slug — current guides, old slugs redirected (Vercel also issues a 308). */
function GuideRoute() {
  const { slug } = useParams();
  const legacy = findGuideByLegacySlug(slug);
  if (legacy) return <Navigate to={`/learn/${legacy.slug}`} replace />;
  if (!findGuide(slug)) return <Pages.NotFound />;
  return <Pages.Guide />;
}

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="buy-usdt" element={<Pages.BuyUsdt />} />
        <Route path="sell-usdt" element={<Pages.SellUsdt />} />
        <Route path="platform" element={<Pages.Platform />} />
        <Route path="networks" element={<Pages.Networks />} />
        <Route path="learn" element={<Pages.Learn />} />
        <Route path="learn/:slug" element={<GuideRoute />} />
        <Route path="about" element={<Pages.About />} />
        <Route path="security" element={<Pages.Security />} />
        <Route path="contact" element={<Pages.Contact />} />
        <Route path="faq" element={<Pages.Faq />} />
        <Route path="legal/:doc" element={<Pages.Legal />} />
        <Route path="*" element={<Pages.NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
