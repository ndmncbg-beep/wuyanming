import { LocalizedSimplePage, simplePageMetadata } from "@/components/LocalizedSimplePage";

export default LocalizedSimplePage("cases");

export const generateMetadata = simplePageMetadata.bind(null, "cases");
