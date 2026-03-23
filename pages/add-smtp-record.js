import dynamic from "next/dynamic";

const AddSMTPRecord = dynamic(() => import("../src/components/AddSMTPRecord"), {
  ssr: false,
});

export default AddSMTPRecord;
