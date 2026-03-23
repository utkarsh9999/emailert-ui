import dynamic from "next/dynamic";

const AddCampaign = dynamic(() => import("../src/components/AddCampaign"), {
  ssr: false,
});

export default AddCampaign;
