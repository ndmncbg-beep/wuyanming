import { OpenStreetMapCard } from "./OpenStreetMapCard";

const defaultAddress = "Room801,NO.456 Taikang Middle Road,Yinzhou,Ningbo,315100 P.R.China";

type CompanyMapCardProps = {
  address?: string;
  zoom?: number;
};

export function CompanyMapCard({ address = defaultAddress, zoom = 14 }: CompanyMapCardProps) {
  return <OpenStreetMapCard address={address} zoom={zoom} />;
}
