import { useState, useEffect } from "react";
import {
  getComprobantes,
  createComprobante,
  updateComprobante,
  getAssetUrl,
  getInquilinos,
  getLocales,
  getContratos,
} from "../services/api";
import "../App.css";

const Comprobantes = () => {
  const [comprobantes, setComprobantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    descripcion: "",
    tipo: "pago",
    contratoId: "",
    inquilinoId: "",
    localId: "",
  });
  const [file, setFile] = useState(null);
  const [inquilinos, setInquilinos] = useState([]);
  const [locales, setLocales] = useState([]);
  const [contratos, setContratos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    descripcion: "",
    tipo: "pago",
    contratoId: "",
    inquilinoId: "",
    localId: "",
    monto: "",
    parcial: false,
  });

  useEffect(() => {
    loadComprobantes();
    loadResources();
  }, []);

  const loadComprobantes = async () => {
    try {
      const data = await getComprobantes();
      setComprobantes(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadResources = async () => {
    try {
      const [inquilinosData, localesData, contratosData] = await Promise.all([
        getInquilinos(),
        getLocales(),
        getContratos(),
      ]);
      setInquilinos(inquilinosData);
      setLocales(localesData);
      setContratos(contratosData);
    } catch (error) {
      console.error("Error cargando recursos para formulario:", error);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const startEdit = (comp) => {
    setEditingId(comp.id);
    setEditData({
      descripcion: comp.descripcion || "",
      tipo: comp.tipo || "pago",
      contratoId: comp.contratoId || "",
      inquilinoId: comp.inquilinoId || "",
      localId: comp.localId || "",
      monto: comp.monto || "",
      parcial: comp.parcial || false,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({
      descripcion: "",
      tipo: "pago",
      contratoId: "",
      inquilinoId: "",
      localId: "",
      monto: "",
      parcial: false,
    });
  };

  const saveEdit = async (id) => {
    try {
      const payload = {
        descripcion: editData.descripcion,
        tipo: editData.tipo,
        contratoId: editData.contratoId || null,
        inquilinoId: editData.inquilinoId || null,
        localId: editData.localId || null,
        monto: Number(editData.monto) || null,
        parcial: Boolean(editData.parcial),
      };

      await updateComprobante(id, payload);
      await loadComprobantes();
      cancelEdit();
    } catch (error) {
      setError(error.message);
    }
  };

  const filteredComprobantes = comprobantes.filter((comp) => {
    if (!searchTerm.trim()) return true;
    const inquilinoNombre = comp.Inquilino?.nombre || "";
    return inquilinoNombre
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!file) {
      setError("Debes seleccionar un archivo");
      return;
    }

    const data = new FormData();
    data.append("comprobante", file);
    data.append("descripcion", formData.descripcion);
    data.append("tipo", formData.tipo);
    if (formData.contratoId) data.append("contratoId", formData.contratoId);
    if (formData.inquilinoId) data.append("inquilinoId", formData.inquilinoId);
    if (formData.localId) data.append("localId", formData.localId);

    try {
      await createComprobante(data);
      setShowForm(false);
      setFormData({
        descripcion: "",
        tipo: "pago",
        contratoId: "",
        inquilinoId: "",
        localId: "",
      });
      setFile(null);
      loadComprobantes();
    } catch (error) {
      setError(error.message);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando comprobantes...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Comprobantes de Pago</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? "Cancelar" : "Subir Comprobante"}
        </button>
      </div>

      {error && (
        <div className="error-message" style={{ marginBottom: "1rem" }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder="Buscar por nombre de inquilino..."
          style={{
            width: "100%",
            padding: "0.75rem",
            borderRadius: "10px",
            border: "1px solid #4b4f58",
            background: "var(--surface-color)",
            color: "white",
          }}
        />
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: "2rem" }}>
          <h2>Subir Nuevo Comprobante</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Archivo</label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFile(e.target.files[0])}
                required
              />
            </div>
            <div className="form-group">
              <label>Descripción</label>
              <textarea
                value={formData.descripcion}
                onChange={(e) =>
                  setFormData({ ...formData, descripcion: e.target.value })
                }
                placeholder="Descripción del comprobante"
              />
            </div>
            <div className="form-group">
              <label>Tipo</label>
              <select
                value={formData.tipo}
                onChange={(e) =>
                  setFormData({ ...formData, tipo: e.target.value })
                }
              >
                <option value="pago">Pago</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div className="form-group">
              <label>Contrato (opcional)</label>
              <select
                value={formData.contratoId}
                onChange={(e) =>
                  setFormData({ ...formData, contratoId: e.target.value })
                }
              >
                <option value="">Sin contrato</option>
                {contratos.map((contrato) => (
                  <option key={contrato.id} value={contrato.id}>
                    {`ID ${contrato.id} - ${contrato.valor} ARS`}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Inquilino (opcional)</label>
              <select
                value={formData.inquilinoId}
                onChange={(e) =>
                  setFormData({ ...formData, inquilinoId: e.target.value })
                }
              >
                <option value="">Sin inquilino</option>
                {inquilinos.map((inquilino) => (
                  <option key={inquilino.id} value={inquilino.id}>
                    {`${inquilino.nombre} (${inquilino.dni})`}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Local (opcional)</label>
              <select
                value={formData.localId}
                onChange={(e) =>
                  setFormData({ ...formData, localId: e.target.value })
                }
              >
                <option value="">Sin local</option>
                {locales.map((local) => (
                  <option key={local.id} value={local.id}>
                    {`${local.nombre || local.direccion || local.id}`}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-primary">
              Subir Comprobante
            </button>
          </form>
        </div>
      )}

      <div className="grid">
        {filteredComprobantes.length === 0 ? (
          <p>No hay comprobantes coincidentes.</p>
        ) : (
          filteredComprobantes.map((comp) => {
            const inquilino = comp.Inquilino;
            const local = comp.Local;
            const contrato = comp.Contrato;

            if (editingId === comp.id) {
              return (
                <div key={comp.id} className="card">
                  <h3>Editar Comprobante #{comp.id}</h3>
                  <div className="form-group">
                    <label>Descripción</label>
                    <textarea
                      value={editData.descripcion}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          descripcion: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Tipo</label>
                    <select
                      value={editData.tipo}
                      onChange={(e) =>
                        setEditData({ ...editData, tipo: e.target.value })
                      }
                    >
                      <option value="pago">Pago</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Monto</label>
                    <input
                      type="number"
                      value={editData.monto}
                      onChange={(e) =>
                        setEditData({ ...editData, monto: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={editData.parcial}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            parcial: e.target.checked,
                          })
                        }
                      />
                      Pago parcial
                    </label>
                  </div>

                  <button
                    className="btn-primary"
                    onClick={() => saveEdit(comp.id)}
                  >
                    Guardar
                  </button>
                  <button className="secondary" onClick={cancelEdit}>
                    Cancelar
                  </button>
                </div>
              );
            }

            return (
              <div key={comp.id} className="card">
                <h3>Comprobante #{comp.id}</h3>
                <p>
                  <strong>Tipo:</strong> {comp.tipo}
                </p>
                <p>
                  <strong>Pagó:</strong> {inquilino?.nombre || "No asignado"}
                </p>
                <p>
                  <strong>Contrato:</strong> {contrato?.id || "No asignado"}
                </p>
                <p>
                  <strong>Local:</strong>{" "}
                  {local
                    ? `${local.direccion || ""} / depto ${local.n_departamento || "-"}`
                    : "No asignado"}
                </p>
                {comp.monto != null && (
                  <p>
                    <strong>Monto:</strong> {comp.monto} ARS
                  </p>
                )}
                <p>
                  <strong>Pago parcial:</strong> {comp.parcial ? "Sí" : "No"}
                </p>
                {comp.descripcion && (
                  <p>
                    <strong>Descripción:</strong> {comp.descripcion}
                  </p>
                )}
                <p>
                  <strong>Fecha:</strong>{" "}
                  {new Date(comp.createdAt).toLocaleDateString()}
                </p>
                <a
                  href={getAssetUrl(comp.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Ver Archivo
                </a>
                <button
                  className="btn-primary"
                  onClick={() => startEdit(comp)}
                  style={{ marginLeft: "0.5rem" }}
                >
                  Editar
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Comprobantes;
