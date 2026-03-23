import dynamic from "next/dynamic";

const ManageContactList = dynamic(() => import("../src/components/ManageContactList"), {
  ssr: false,
});

export default ManageContactList;
