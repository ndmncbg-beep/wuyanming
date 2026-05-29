import { LocalizedSimplePage, simplePageMetadata } from "@/components/LocalizedSimplePage";

export default LocalizedSimplePage("blog");

export const generateMetadata = simplePageMetadata.bind(null, "blog");
