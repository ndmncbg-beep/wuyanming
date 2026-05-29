import { LocalizedSimplePage, simplePageMetadata } from "@/components/LocalizedSimplePage";

export default LocalizedSimplePage("about");

export const generateMetadata = simplePageMetadata.bind(null, "about");
