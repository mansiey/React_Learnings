import React, {useState} from 'react';

const ROLES = ["Frontend", "Backend", "Full-Stack"];

const ManualForm = () => {
    const [values, setValues] = useState({
        name: "",
        email: "",
        role: "Full-Stack",
        experience: "",
        cover: ""
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    function set(field) {
        return (e) => setValues((v) => ({...v, [field]: e.target.value}));
    }
     
    function validate(v){
        const err = {};

        if(!v.name.trim()) {
            err.name = "Name is required";
        }

        return err;
    }

    function submit(event) {
        event.preventDefault();
        const err = validate(values);

        setErrors(err);

        if(Object.keys(err).length === 0) setSubmitted(true);
    }

    if(submitted){
        return (
            <div>
                <h1> Form submitted successfully </h1>
            </div>
        )
    }

  return (
    <div>
        <form onSubmit={submit} noValidate>
            <label>
                Full Name:
                <input value={values.name} onChange={set('name')} />
                {errors.name && <span>{errors.name}</span> }
            </label>
            <br />
            <label>
                Email:
                <input value={values.email} onChange={set('email')} />
            </label>
            <br />
            <label>
                Experience:
                <input value={values.experience} onChange={set('experience')} />
            </label>
            <br />

            <button type='submit'> Submit </button>
        </form>
    </div>
  )
}

export default ManualForm;

