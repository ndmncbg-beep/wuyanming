import { LocalizedSimplePage, simplePageMetadata } from "@/components/LocalizedSimplePage";

export default LocalizedSimplePage("downloads");

export const generateMetadata = simplePageMetadata.bind(null, "downloads");
