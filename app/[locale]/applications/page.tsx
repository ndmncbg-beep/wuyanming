import { LocalizedSimplePage, simplePageMetadata } from "@/components/LocalizedSimplePage";

export default LocalizedSimplePage("applications");

export const generateMetadata = simplePageMetadata.bind(null, "applications");
