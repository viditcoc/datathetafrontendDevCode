const FIELD_CONFIG = [
  {
    name: "profile_picture_url",
    label: "Profile Image",    
    component: "Dropzone",
    visible: true,
  },
  {
    name: "firstname",
    label: "First Name",
    required: true,
    component: "InputText2",
    placeholder: "First Name",
  },
  {
    name: "lastname",
    label: "Last Name",
    required: true,
    component: "InputText2",
    placeholder: "Last Name",
  },
  {
    name: "address",
    label: "Address",
  
    component: "InputText2",
    placeholder: "Address",
  },
  {
    name: "phone_number",
    label: "Contact Phone",
 
    component: "InputText2",
    placeholder: "Contact Phone",
  },
  {
    name: "postal_code",
    label: "Postal Code",
     
    component: "InputText2",
    placeholder: "Postal Code",
  },
  {
    name: "company",
    label: "Company",
    
    component: "InputText2",
    placeholder: "Company",
    visible:false
  },
  {
    name: "companySite",
    label: "Company Site",
    component: "InputText2",
    placeholder: "Company Site",
    visible:false
  },
  {
    name: "country_id",
    label: "Country",
    
    component: "Select",
    options: [], // will populate dynamically
  },
  {
    name: "timezone_id",
    label: "Time Zone",
    component: "Select",
    options: [], // will populate dynamically
  },
  {
    name: "language_id",
    label: "Language",
    component: "Select",
    options: [], // will populate dynamically
    description:
      "Please select a preferred language, including date, time, and number formatting.",
  },
];

export default FIELD_CONFIG;
