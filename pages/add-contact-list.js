import dynamic from "next/dynamic";

const AddContactList = dynamic(() => import("../src/components/AddContactList"), {
  ssr: false,
});

export default AddContactList;
