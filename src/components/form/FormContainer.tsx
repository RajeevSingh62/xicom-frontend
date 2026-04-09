"use client";


import { createCandidate, uploadFile } from "@/src/services/api";
import { FormValues } from "@/src/types/form.type";
import { isValidAge } from "@/src/validator/validator";
import { useForm, useFieldArray } from "react-hook-form";


export default function FormContainer() {
const {
  register,
  handleSubmit,
  watch,
  control,
} = useForm<FormValues>({
  defaultValues: {
    sameAsResidential: false,
    documents: [
      { fileName: "", fileType: "", file: undefined as any },
      { fileName: "", fileType: "", file: undefined as any },
    ],
  },
});

  const { fields } = useFieldArray({
    control,
    name: "documents",
  });

  const sameAsResidential = watch("sameAsResidential");


const onSubmit = async (data: FormValues) => {
  // 🔥 Age validation
  if (!isValidAge(data.dob)) {
    alert("Age must be at least 18");
    return;
  }

  try {
    // Upload each document sequentially and collect URLs
    const documentsWithUrls = [];
    for (const doc of data.documents) {
      if (doc.file && doc.file[0]) {
        const uploadResponse = await uploadFile(doc.file[0]);
        if (uploadResponse.success) {
          documentsWithUrls.push({
            fileName: doc.fileName,
            fileType: doc.fileType,
            fileUrl: uploadResponse.data.fileUrl,
          });
        } else {
          throw new Error("Upload failed");
        }
      } else {
        throw new Error("File missing");
      }
    }

    // Construct the simplified flat payload
    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      dob: data.dob,
      resStreet1: data.resStreet1,
      resStreet2: data.resStreet2,
      perStreet1: data.sameAsResidential ? data.resStreet1 : data.perStreet1,
      perStreet2: data.sameAsResidential ? data.resStreet2 : data.perStreet2,
      documents: documentsWithUrls,
    };

    const res = await createCandidate(payload);
    console.log("SUCCESS:", res);
  } catch (err) {
    console.error(err);
  }
};

  return (
    <div className="form-wrapper">
      <h1 className="title">MERN STACK MACHINE TEST</h1>

      <form className="form" onSubmit={handleSubmit(onSubmit)}>
    
        <div className="row">
          <input
            placeholder="First Name *"
            {...register("firstName", { required: true })}
          />
          <input
            placeholder="Last Name *"
            {...register("lastName", { required: true })}
          />
        </div>

        <div className="row">
          <input
            placeholder="Email *"
            {...register("email", { required: true })}
          />
          <input
            type="date"
            {...register("dob", { required: true })}
          />
        </div>

  
        <h3>Residential Address</h3>
        <div className="row">
          <input
            placeholder="Street 1 *"
            {...register("resStreet1", { required: true })}
          />
          <input
            placeholder="Street 2 *"
            {...register("resStreet2", { required: true })}
          />
        </div>

        <div className="checkbox">
          <input type="checkbox" {...register("sameAsResidential")} />
          <label>Same as Residential Address</label>
        </div>

        <h3>Permanent Address</h3>
        <div className="row">
          <input
            placeholder="Street 1"
            {...register("perStreet1", {
              required: !sameAsResidential,
            })}
          />
          <input
            placeholder="Street 2"
            {...register("perStreet2", {
              required: !sameAsResidential,
            })}
          />
        </div>

     
        <h3>Upload Documents</h3>

        {fields.map((field, index) => (
          <div className="doc-row" key={field.id}>
            <input
              placeholder="File Name *"
              {...register(`documents.${index}.fileName`, {
                required: true,
              })}
            />

            <select
              {...register(`documents.${index}.fileType`, {
                required: true,
              })}
            >
              <option value="">Type of File *</option>
              <option value="image">Image</option>
              <option value="pdf">PDF</option>
            </select>

            <input
              type="file"
              {...register(`documents.${index}.file`, {
                required: true,
              })}
            />
          </div>
        ))}

        <button className="submit-btn">Submit</button>
      </form>
    </div>
  );
}