import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInquilinos,
  createInquilino,
  deleteInquilino,
  updateInquilino,
  clearSuccess,
} from "../redux/slices/inquilinoSlice";

export default function Inquilinos() {
  const dispatch = useDispatch();
  const {
    inquilinos: items,
    loading,
    success,
  } = useSelector((state) => state.inquilinos);
  const [form, setForm] = useState({ nombre: "", telefono: "", dni: "" });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ nombre: "", telefono: "", dni: "" });

  useEffect(() => {
    dispatch(fetchInquilinos());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      alert(editingId ? "Inquilino actualizado exitosamente" : "Inquilino registrado exitosamente");
      dispatch(clearSuccess());
      setForm({ nombre: "", telefono: "", dni: "" });
      setEditingId(null);
      setEditForm({ nombre: "", telefono: "", dni: "" });
    }
  }, [success, dispatch, editingId]);

  const handleDelete = async (id) => {
    if (window.confirm("¿Está seguro de que desea eliminar este inquilino?")) {
      dispatch(deleteInquilino(id));
    }
  };

  const handleEditClick = (item) => {
    setEditingId(item.id);
    setEditForm({ nombre: item.nombre, telefono: item.telefono, dni: item.dni });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({ nombre: "", telefono: "", dni: "" });
  };

  async function submit(e) {
    e.preventDefault();
    try {
      if (editingId) {
        dispatch(updateInquilino({ id: editingId, data: editForm }));
      } else {
        dispatch(createInquilino(form));
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div style={{ animation: "fadeIn 0.5s ease-out" }}>
      <div className="card" style={{ marginBottom: "2.5rem" }}>
        <h3
          style={{
            fontSize: "1.5rem",
            fontWeight: "700",
            marginBottom: "1.5rem",
          }}
        >
          {editingId ? "Editar Inquilino" : "Registrar Nuevo Inquilino"}
        </h3>
        <form
          onSubmit={submit}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr auto",
            gap: "1.25rem",
            alignItems: "end",
            width: "100%",
          }}
        >
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Nombre Completo</label>
            <input
              name="nombre"
              placeholder="Ej: Sofía López"
              value={editingId ? editForm.nombre : form.nombre}
              onChange={(e) =>
                editingId
                  ? setEditForm({ ...editForm, nombre: e.target.value })
                  : setForm({ ...form, nombre: e.target.value })
              }
              required
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Teléfono</label>
            <input
              name="telefono"
              placeholder="Ej: +54 9 11 ..."
              value={editingId ? editForm.telefono : form.telefono}
              onChange={(e) =>
                editingId
                  ? setEditForm({ ...editForm, telefono: e.target.value })
                  : setForm({ ...form, telefono: e.target.value })
              }
              required
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>DNI / Documento</label>
            <input
              name="dni"
              placeholder="Sin puntos ni espacios"
              value={editingId ? editForm.dni : form.dni}
              onChange={(e) =>
                editingId
                  ? setEditForm({ ...editForm, dni: e.target.value })
                  : setForm({ ...form, dni: e.target.value })
              }
              required
            />
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              type="submit"
              style={{ padding: "0.875rem 1.5rem", width: "100%" }}
              disabled={loading}
            >
              {loading ? "Procesando..." : editingId ? "Actualizar" : "Añadir"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="secondary"
                style={{ padding: "0.875rem 1.5rem" }}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h3
          style={{
            fontSize: "1.5rem",
            fontWeight: "700",
            marginBottom: "1.5rem",
          }}
        >
          Listado de Inquilinos
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>DNI</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id}>
                  <td
                    style={{ fontWeight: "600", color: "var(--accent-color)" }}
                  >
                    {i.nombre}
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>
                    {i.telefono}
                  </td>
                  <td>{i.dni}</td>
                  <td>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "20px",
                        background: "rgba(16, 185, 129, 0.1)",
                        color: "var(--success-color)",
                        fontWeight: "700",
                      }}
                    >
                      ACTIVO
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      <button
                        onClick={() => handleEditClick(i)}
                        style={{
                          padding: "0.4rem 0.8rem",
                          fontSize: "0.75rem",
                          background: "rgba(59, 130, 246, 0.1)",
                          color: "#3b82f6",
                          border: "1px solid rgba(59, 130, 246, 0.3)",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontWeight: "600",
                        }}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => handleDelete(i.id)}
                        style={{
                          padding: "0.4rem 0.8rem",
                          fontSize: "0.75rem",
                          background: "rgba(239, 68, 68, 0.1)",
                          color: "#ef4444",
                          border: "1px solid rgba(239, 68, 68, 0.3)",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontWeight: "600",
                        }}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    style={{
                      textAlign: "center",
                      padding: "3rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    No hay inquilinos registrados todavía.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
