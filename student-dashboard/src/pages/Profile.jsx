function Profile() {
  const email = localStorage.getItem("userEmail") || "student@example.com"

  return (
    <main className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full">

      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          My Profile
        </h1>

        <p className="text-gray-500 mt-1">
          Manage your student profile
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-4xl">
            👤
          </div>

          <div className="text-center sm:text-left">

            <h2 className="text-xl font-bold text-gray-900">
              Tushar
            </h2>

            <p className="text-gray-500 mt-1">
              {email}
            </p>

            <p className="text-sm text-blue-600 mt-2">
              BCA Student
            </p>

          </div>

        </div>

        <div className="border-t mt-6 pt-6">

          <h3 className="font-semibold text-gray-900">
            Account Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

            <div>
              <p className="text-sm text-gray-500">
                Name
              </p>

              <p className="font-medium mt-1">
                Tushar
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Email
              </p>

              <p className="font-medium mt-1">
                {email}
              </p>
            </div>

          </div>

        </div>

      </div>

    </main>
  )
}

export default Profile