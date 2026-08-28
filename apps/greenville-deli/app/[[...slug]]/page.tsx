import { DemoSite } from "@locallift/restaurant-core";
import { business } from "../../config";
export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) { const slug = (await params).slug ?? []; return <DemoSite config={business} path={slug.length ? `/${slug.join("/")}` : "/"} />; }
