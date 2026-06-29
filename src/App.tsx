import { useState, useEffect } from "react";
import completeIcon from "./assets/icon-success-check.svg";
import "./App.css";

type FieldName =
    | "firstName"
    | "lastName"
    | "email"
    | "queryType"
    | "consent"
    | "message";

type Field = {
    value: string | boolean;
    error: string;
};

type FieldsState = {
    firstName: Field;
    lastName: Field;
    email: Field;
    queryType: Field;
    consent: Field;
    message: Field;
};

function App() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [fields, setFields] = useState<FieldsState>({
        firstName: { value: "", error: "" },
        lastName: { value: "", error: "" },
        email: { value: "", error: "" },
        queryType: { value: "", error: "" },
        consent: { value: false, error: "" },
        message: { value: "", error: "" },
    });

    const validateEmail = (email: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    const handleChange =
        (field: FieldName, radioValue?: string) =>
        (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            const target = e.target;
            const value =
                target instanceof HTMLInputElement && target.type === "checkbox"
                    ? target.checked
                    : (radioValue ?? target.value);

            setFields((prev) => ({
                ...prev,
                [field]: { error: "", value },
            }));
        };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newFields = { ...fields };

        for (const key of Object.keys(newFields) as FieldName[]) {
            const field = newFields[key];
            if (!field.value) {
                newFields[key] = {
                    ...field,
                    error:
                        key === "consent"
                            ? "To submit this form, please consent to being contacted"
                            : key === "queryType"
                              ? "Please select a query type"
                              : "This field is requiered",
                };
            }
            if (key === "email" && field.value) {
                if (!validateEmail(String(field.value)))
                    newFields[key] = {
                        ...field,
                        error: "Please enter a valid email address",
                    };
            }
        }
        setFields(newFields);
        const hasErrors = Object.values(newFields).some((f) => f.error);
        if (hasErrors) return;
        else {
            for (const key of Object.keys(newFields) as FieldName[]) {
                newFields[key] = {
                    value: "",
                    error: "",
                };
            }
            setIsSubmitted(true);
            setFields(newFields);
        }
    };

    useEffect(() => {
        if (!isSubmitted) return;
        const timer = setTimeout(() => {
            setIsSubmitted(false);
        }, 10000);
        return () => clearTimeout(timer);
    }, [isSubmitted]);

    return (
        <>
            <div className="wrapper">
                <h1>Contact Us</h1>
                <form
                    className="form__container"
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <div className="form__initials">
                        <div className="form__firstName">
                            <label htmlFor="firstName">
                                First Name <span className="required"> *</span>
                            </label>
                            <input
                                className={
                                    fields.firstName.error ? "error" : ""
                                }
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={fields.firstName.value as string}
                                onChange={handleChange("firstName")}
                            />
                            <div className="error-field">
                                {fields.firstName.error || ""}
                            </div>
                        </div>
                        <div className="form__lastName">
                            <label htmlFor="lastName">
                                Last Name <span className="required"> *</span>
                            </label>
                            <input
                                className={fields.lastName.error ? "error" : ""}
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={fields.lastName.value as string}
                                onChange={handleChange("lastName")}
                            />
                            <div className="error-field">
                                {fields.lastName.error || ""}
                            </div>
                        </div>
                    </div>
                    <div className="form__emailAddress">
                        <label htmlFor="email">
                            Email Address <span className="required"> *</span>
                        </label>
                        <input
                            className={fields.email.error ? "error" : ""}
                            type="text"
                            id="email"
                            name="email"
                            value={fields.email.value as string}
                            onChange={handleChange("email")}
                        />
                        <div className="error-field">
                            {fields.email.error || ""}
                        </div>
                    </div>
                    <fieldset className="form__queryType">
                        <legend>
                            Query Type <span className="required"> *</span>
                        </legend>
                        <div className="form__radios">
                            <div
                                className={`form__general-enquiry ${fields.queryType.error ? "error" : ""} ${fields.queryType.value == "general" ? "selected" : ""}`}
                            >
                                <label htmlFor="general" className="radio">
                                    <input
                                        type="radio"
                                        name="queryType"
                                        id="general"
                                        checked={
                                            fields.queryType.value === "general"
                                        }
                                        onChange={handleChange(
                                            "queryType",
                                            "general",
                                        )}
                                    />
                                    <span className="radio__icon"></span>
                                    General Enquiry
                                </label>
                            </div>
                            <div
                                className={`form__support-request ${fields.queryType.error ? "error" : ""} ${fields.queryType.value == "support" ? "selected" : ""}`}
                            >
                                <label htmlFor="support" className="radio">
                                    <input
                                        type="radio"
                                        name="queryType"
                                        id="support"
                                        checked={
                                            fields.queryType.value === "support"
                                        }
                                        onChange={handleChange(
                                            "queryType",
                                            "support",
                                        )}
                                    />
                                    <span className="radio__icon"></span>
                                    Support Request
                                </label>
                            </div>
                        </div>
                        <div className="error-field">
                            {fields.queryType.error || ""}
                        </div>
                    </fieldset>
                    <div className="form__message">
                        <label htmlFor="message-field">
                            Message <span className="required"> *</span>
                        </label>
                        <textarea
                            className={fields.message.error ? "error" : ""}
                            id="message-field"
                            name="message-field"
                            rows={5}
                            value={fields.message.value as string}
                            onChange={handleChange("message")}
                        />
                        <div className="error-field">
                            {fields.message.error || ""}
                        </div>
                    </div>
                    <div className="form__checkbox">
                        <label
                            htmlFor="consent"
                            className="form__input-checkbox"
                        >
                            <input
                                type="checkbox"
                                id="consent"
                                name="consent"
                                checked={fields.consent.value as boolean}
                                onChange={handleChange("consent")}
                            />
                            <span className="checkbox__icon"></span>I nereby
                            consent to being contacted by the team
                            <span className="required"> *</span>
                        </label>
                        <div className="error-field">
                            {fields.consent.error || ""}
                        </div>
                    </div>
                    <button type="submit" className="form__submit-btn">
                        Submit
                    </button>
                </form>
            </div>
            <div
                className={`notification ${isSubmitted ? "submitted" : ""}`}
                role="status"
                aria-live="polite"
            >
                <div className="notification__header">
                    <img src={completeIcon} alt="completeIcon" />
                    <span>Message Sent!</span>
                </div>
                <div className="notification__body">
                    <span>
                        Thanks for completing the form. We'll be in touch soon!
                    </span>
                </div>
            </div>
            <footer className="attribution">
                Challenge by{" "}
                <a
                    href="https://www.frontendmentor.io?ref=challenge"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Frontend Mentor
                </a>
                . Coded by{" "}
                <a
                    href="https://github.com/ShamardinaEM"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ShamardinaEM
                </a>
                .
            </footer>
        </>
    );
}

export default App;
