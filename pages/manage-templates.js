import dynamic from "next/dynamic";

const ManageTemplates = dynamic(() => import("../src/components/ManageTemplates"), {
  ssr: false,
});

export default ManageTemplates;
