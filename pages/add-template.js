import dynamic from "next/dynamic";

const AddTemplate = dynamic(() => import("../src/components/AddTemplate"), {
  ssr: false,
});

export default AddTemplate;
