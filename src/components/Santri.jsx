function Santri({ nama, kelas, hobi, aktif }) {
  return (
    <>
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg border border-gray-200">
        <h2 className="mb-4 text-2xl font-bold text-gray-800">
          {nama}
        </h2>

        <div className="space-y-2 text-gray-600">
          <p>
            <span className="font-semibold text-gray-800">Kelas:</span>{" "}
            {kelas}
          </p>

          <p>
            <span className="font-semibold text-gray-800">Hobi:</span>{" "}
            {hobi}
          </p>

          <p>
            <span className="font-semibold text-gray-800">Status:</span>{" "}
            <span
              className={
                aktif
                  ? "font-semibold text-green-600"
                  : "font-semibold text-red-600"
              }
            >
              {aktif ? "Aktif" : "Tidak Aktif"}
            </span>
          </p>
        </div>
      </div>
    </>
  );
}

export default Santri;