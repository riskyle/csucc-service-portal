import { useParams } from "react-router";

const RequestDetails = () => {
  let params = useParams();
  return <h1>Request Details Page for ID: {params.id}</h1>;
};

export default RequestDetails;
