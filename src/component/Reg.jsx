import { useForm } from "react-hook-form";

function Reg() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleSubmit1 = (data) => {
    console.log(data);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <form
        className="border p-4 rounded shadow"
        style={{ width: "400px" }}
        onSubmit={handleSubmit(handleSubmit1)}
      >
        <h2 className="text-center mb-4">Register</h2>

        {/* Email */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>

          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email",
              },
            })}
          />

          <p className="text-danger">{errors.email?.message}</p>
        </div>

        {/* Password */}
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>

          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Enter password"
            {...register("password", {
              required: "Password is required",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                message:
                  "Password must contain uppercase, lowercase, number, special character and be at least 8 characters.",
              },
            })}
          />

          <p className="text-danger">{errors.password?.message}</p>
        </div>

        {/* Phone */}
        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone Number
          </label>

          <input
            type="text"
            className="form-control"
            id="phone"
            placeholder="Enter phone number"
            {...register("phone", {
              required: "Phone number is is required",
              pattern: {
                value: /^[6-9]\d{9}$/,
                message: "Enter a valid 10-digit Indian mobile number",
              },
            })}
          />

          <p className="text-danger">{errors.phone?.message}</p>
        </div>

        {/* Age */}
        <div className="mb-3">
          <label htmlFor="age" className="form-label">
            Age
          </label>

          <input
            type="number"
            className="form-control"
            id="age"
            placeholder="Enter age"
            {...register("age", {
              required: "Age is required",
              min: {
                value: 18,
                message: "Age must be at least 18",
              },
              max: {
                value: 100,
                message: "Age cannot be more than 100",
              },
            })}
          />

          <p className="text-danger">{errors.age?.message}</p>
        </div>

        {/* Remember Me */}
        <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            id="remember"
            {...register("remember", {
              required: "Please select Remember Me",
            })}
          />

          <label className="form-check-label" htmlFor="remember">
            Remember me
          </label>

          <p className="text-danger">{errors.remember?.message}</p>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Reg;