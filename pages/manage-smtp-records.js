import dynamic from "next/dynamic";

const ManageSMTPRecords = dynamic(() => import("../src/components/ManageSMTPRecords"), {
  ssr: false,
});

export default ManageSMTPRecords;
