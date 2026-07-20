import Navbar from "../components/navbar";

const Login = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-64px)] bg-slate-50">
        <div className="mx-auto grid min-h-[calc(100vh-64px)] max-w-7xl lg:grid-cols-2">

          {/* Left Side */}
          <div className="hidden flex-col justify-center px-12 lg:flex">
            <span className="mb-5 w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              BVRIT InterviewHub
            </span>

            <h1 className="text-6xl font-black leading-tight text-slate-900">
              Welcome
              <span className="block text-blue-600">
                Back.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-8 text-slate-600">
              Access interview experiences shared by seniors, prepare smarter,
              and walk into your placements with confidence.
            </p>
          </div>

          {/* Right Side */}
          <div className="flex items-center justify-center px-6 py-12">
            <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">

              <h2 className="text-3xl font-bold text-slate-900">
                Sign In
              </h2>

              <p className="mt-2 text-slate-600">
                Login to continue.
              </p>

              <form className="mt-8 space-y-5">

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    College Email
                  </label>

                  <input
                    type="email"
                    placeholder="you@bvrit.ac.in"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Password
                  </label>

                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                  />
                </div>

                <button
                  className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Login
                </button>

              </form>

              <div className="my-8 flex items-center">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="mx-4 text-sm text-slate-500">OR</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                className="w-full rounded-xl border border-slate-300 py-3 font-semibold transition hover:bg-slate-100"
              >
                Continue with Google
              </button>

            </div>
          </div>

        </div>
      </main>
    </>
  );
};

export default Login;