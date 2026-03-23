import dynamic from "next/dynamic";

const ManageCampaigns = dynamic(() => import("../src/components/ManageCampaigns"), {
  ssr: false,
});

export default ManageCampaigns;
