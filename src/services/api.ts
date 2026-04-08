const BASE_URL = "http://localhost:5000/api"; //  if want use local base url

/* ================= CREATE CANDIDATE ================= */
export const createCandidate = async (data: any) => {
  try {
    const formData = new FormData();

  
    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("email", data.email);
    formData.append("dob", data.dob);

 
    formData.append(
      "residentialAddress",
      JSON.stringify(data.residentialAddress)
    );
    formData.append(
      "permanentAddress",
      JSON.stringify(data.permanentAddress)
    );

  
    data.documents.forEach((doc: any, index: number) => {
      formData.append(`documents[${index}][fileName]`, doc.fileName);
      formData.append(`documents[${index}][fileType]`, doc.fileType);
      formData.append(`documents[${index}][file]`, doc.file);
    });

    const response = await fetch(`${BASE_URL}/candidate`, {
      method: "POST",
      body: formData,
    });

    return await response.json();
  } catch (error) {
    console.error("API ERROR:", error);
    throw error;
  }
};