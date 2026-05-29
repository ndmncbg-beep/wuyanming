import { LocalizedSimplePage, simplePageMetadata } from "@/components/LocalizedSimplePage";

export default LocalizedSimplePage("factory");

export const generateMetadata = simplePageMetadata.bind(null, "factory");
