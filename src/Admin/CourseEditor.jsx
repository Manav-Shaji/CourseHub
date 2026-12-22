import { useParams } from "react-router-dom";
import CourseManagement from "./CourseManagement.jsx";

function CourseEditor(props) {
  const { id } = useParams();
  return <CourseManagement key={id} {...props} editingId={id} />;
}

export default CourseEditor;
