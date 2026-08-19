import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"
import { useEffect, useState } from "react";
import API from "../configs/API"

function TableSiswa() {
    const [Data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [selectedSiswa, setSelectedSiswa] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [formData, setFormData] = useState({
        namaSiswa: "",
        alamatSiswa: "",
        tglLahirSiswa: "",
        jurusanSiswa: ""
    });

    const getPosts = async () => {
        try {
            const response = await API.get("/data-siswa");
            setData(response.data);
        } catch (err) {
            setError("Gagal Mengambil Data");
            console.log(err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        getPosts();
    }, []);

    const handleTambah = () => {
        setSelectedSiswa(null);
        setFormData({
            namaSiswa: "",
            alamatSiswa: "",
            tglLahirSiswa: "",
            jurusanSiswa: ""
        });
        setShowModal(true);
    };

    const handleEdit = (siswa) => {
        setSelectedSiswa(siswa);
        setFormData({
            namaSiswa: siswa.namaSiswa,
            alamatSiswa: siswa.alamatSiswa,
            tglLahirSiswa: siswa.tglLahirSiswa,
            jurusanSiswa: siswa.jurusanSiswa
        });
        setShowModal(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Apakah Anda yakin ingin menghapus data siswa ini?")) {
            try {
                await API.delete(
                    `/data-siswa/${id}`
                );
                setSuccess("Data siswa berhasil dihapus!");
                getPosts();
                setTimeout(() => {
                    setSuccess("");
                }, 3000);
            } catch (err) {
                setError("Gagal menghapus data siswa");
                setTimeout(() => {
                    setError("");
                }, 3000);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedSiswa) {
                await API.put(
                    `/data-siswa/${selectedSiswa.id}`,
                    formData
                );
                setSuccess("Data siswa berhasil diubah!");
            } else {
                await API.post(
                    "/data-siswa",
                    formData
                );
                setSuccess("Data siswa berhasil ditambahkan!");
            }
            setShowModal(false);
            getPosts();
            setTimeout(() => {
                setSuccess("");
            }, 3000);
        } catch (err) {
            console.log(err);
            setError(
                selectedSiswa
                    ? "Gagal mengubah data siswa"
                    : "Gagal menambahkan data siswa"
            );
            setTimeout(() => {
                setError("");
            }, 3000);
        }
    };

    if (loading) {
        return <h2>Loading ....</h2>;
    }

    return (
        <>
            <div style={{ paddingLeft: "10px", paddingRight: "10px" }}>
                {error && (
                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                        {error}
                        <button type="button" className="btn-close" onClick={() => setError("")}></button>
                    </div>
                )}
                {success && (
                    <div className="alert alert-success alert-dismissible fade show" role="alert">
                        {success}
                        <button type="button" className="btn-close" onClick={() => setSuccess("")}></button>
                    </div>
                )}
                <div className="d-flex justify-content-between align-items-center my-3">
                    <h1>Data Siswa</h1>
                    <button
                        className="btn btn-primary"
                        onClick={handleTambah}>
                        + Tambah Siswa
                    </button>
                </div>
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>Kode Siswa</th>
                            <th>Nama Siswa</th>
                            <th>Alamat Siswa</th>
                            <th>Tgl Lahir Siswa</th>
                            <th>Jurusan Siswa</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Data.length > 0 ? (
                            Data.map((siswa) => (
                                <tr key={siswa.id}>
                                    <td>{siswa.id}</td>
                                    <td>{siswa.namaSiswa}</td>
                                    <td>{siswa.alamatSiswa}</td>
                                    <td>{siswa.tglLahirSiswa}</td>
                                    <td>{siswa.jurusanSiswa}</td>
                                    <td>
                                        <button
                                            onClick={() => handleEdit(siswa)}
                                            className="btn btn-warning btn-sm me-2">
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(siswa.id)}
                                            className="btn btn-danger btn-sm">
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center">
                                    Tidak ada data siswa
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            {showModal && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <form onSubmit={handleSubmit}>
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        {selectedSiswa ? "Edit Data Siswa" : "Tambah Data Siswa"}
                                    </h5>

                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowModal(false)}
                                    ></button>
                                </div>
                                <div className="modal-body text-start">
                                    {/* Nama */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Nama
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="namaSiswa"
                                            value={formData.namaSiswa}
                                            onChange={handleChange}
                                            required />
                                    </div>

                                    {/* Alamat */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Alamat
                                        </label>
                                        <textarea
                                            className="form-control"
                                            name="alamatSiswa"
                                            value={formData.alamatSiswa}
                                            onChange={handleChange}
                                            rows="3"
                                            required></textarea>
                                    </div>

                                    {/* Tanggal Lahir */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Tanggal Lahir
                                        </label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            name="tglLahirSiswa"
                                            value={formData.tglLahirSiswa}
                                            onChange={handleChange}
                                            required />
                                    </div>

                                    {/* Jurusan */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Jurusan
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="jurusanSiswa"
                                            value={formData.jurusanSiswa}
                                            onChange={handleChange}
                                            placeholder="Masukkan jurusan"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowModal(false)}>
                                        Batal
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary">
                                        {selectedSiswa ? "Simpan Perubahan" : "Tambah Siswa"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    );

}

export default TableSiswa;