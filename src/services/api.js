const BASE = import.meta.env.VITE_API_BASE;
const TENANT_BASE = import.meta.env.VITE_TENANT_BASE;
const ASSETS_BASE =
  import.meta.env.VITE_ASSETS_BASE ||
  (BASE.endsWith("/alquileres") ? BASE.replace(/\/alquileres$/, "") : BASE);

async function login(username, password) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error de login");
  }

  return res.json();
}

async function forgotPassword(email) {
  const res = await fetch(`${BASE}/auth/forgot-password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al enviar email");
  }

  return res.json();
}

async function resetPassword(token, newPassword) {
  const res = await fetch(`${BASE}/auth/reset-password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token, newPassword }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al resetear contraseña");
  }

  return res.json();
}

// Devuelve URL completa de recursos estáticos (pdf, imágenes, uploads)
const getAssetUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path.slice(1) : path;
  return `${ASSETS_BASE}/${normalized}`;
};

// Obtener el token del sessionStorage
const getAuthHeaders = () => {
  const token = sessionStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

// Obtener headers para FormData (no incluye Content-Type)
const getAuthHeadersFormData = () => {
  const token = sessionStorage.getItem("token");
  const headers = {};

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

// Inquilinos
async function getInquilinos() {
  const res = await fetch(`${BASE}/inquilino`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error obteniendo inquilinos");
  return res.json();
}

async function createInquilino(payload) {
  const res = await fetch(`${BASE}/inquilino`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Error creando inquilino");
  console.log("que envio al back desde la api: ", payload);

  return res.json();
}

async function deleteInquilino(id) {
  const res = await fetch(`${BASE}/inquilino/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error eliminando inquilino");
  return res.json();
}

// Locales
async function getLocales() {
  const res = await fetch(`${BASE}/local`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error obteniendo locales");
  return res.json();
}

async function getLocalById(id) {
  const res = await fetch(`${BASE}/local/${id}`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Local no encontrado");
  return res.json();
}

async function createLocal(payload) {
  const isFormData = payload instanceof FormData;
  const headers = isFormData ? getAuthHeadersFormData() : getAuthHeaders();
  const body = isFormData ? payload : JSON.stringify(payload);

  const res = await fetch(`${BASE}/local`, {
    method: "POST",
    headers: headers,
    body: body,
  });
  if (!res.ok) throw new Error("Error creando local");
  return res.json();
}

async function updateLocal(id, payload) {
  const isFormData = payload instanceof FormData;
  const headers = isFormData ? getAuthHeadersFormData() : getAuthHeaders();
  const body = isFormData ? payload : JSON.stringify(payload);

  const res = await fetch(`${BASE}/local/${id}`, {
    method: "PUT",
    headers: headers,
    body: body,
  });
  if (!res.ok) throw new Error("Error actualizando local");
  return res.json();
}

async function deleteLocal(id) {
  const res = await fetch(`${BASE}/local/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error eliminando local");
  return res.json();
}

// Contratos
async function getContratos() {
  const res = await fetch(`${BASE}/contrato`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error obteniendo contratos");
  return res.json();
}

// Contrato por ID
async function getContratoById(id) {
  const res = await fetch(`${BASE}/contrato/${id}`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Contrato no encontrado");
  return res.json();
}

async function createContrato(payload) {
  const isFormData = payload instanceof FormData;
  const headers = isFormData ? getAuthHeadersFormData() : getAuthHeaders();
  const body = isFormData ? payload : JSON.stringify(payload);

  const res = await fetch(`${BASE}/contrato`, {
    method: "POST",
    headers: headers,
    body: body,
  });
  if (!res.ok) throw new Error("Error creando contrato");
  return res.json();
}

async function updateContrato(id, payload) {
  const res = await fetch(`${BASE}/contrato/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let err = "Error actualizando contrato";
    try {
      const body = await res.json();
      err = body.message || body.error || JSON.stringify(body);
    } catch (e) {}
    throw new Error(err);
  }
  return res.json();
}

async function getTenantByDni(dni) {
  const res = await fetch(`${TENANT_BASE}/tenant/inquilino/dni/${dni}`);
  if (!res.ok) {
    if (res.status === 404) {
      throw new Error("No se encontró inquilino con ese DNI.");
    }
    throw new Error("Error al buscar inquilino.");
  }
  return res.json();
}

async function renewContrato(id, payload) {
  const isFormData = payload instanceof FormData;
  const headers = isFormData ? getAuthHeadersFormData() : getAuthHeaders();
  const body = isFormData ? payload : JSON.stringify(payload);

  const res = await fetch(`${BASE}/contrato/${id}/renovar`, {
    method: "POST",
    headers: headers,
    body: body,
  });
  if (!res.ok) {
    let err = "Error renovando contrato";
    try {
      const body = await res.json();
      err = body.message || body.error || JSON.stringify(body);
    } catch (e) {}
    throw new Error(err);
  }
  return res.json();
}

async function createReparacion(payload) {
  const isFormData = payload instanceof FormData;
  const headers = isFormData ? getAuthHeadersFormData() : getAuthHeaders();
  const body = isFormData ? payload : JSON.stringify(payload);

  const res = await fetch(`${BASE}/reparacion`, {
    method: "POST",
    headers: headers,
    body: body,
  });
  if (!res.ok) throw new Error("Error creando reparación");
  return res.json();
}

async function uploadContratoComprobante(id, file) {
  const formData = new FormData();
  formData.append("comprobantePago", file);

  const res = await fetch(`${BASE}/contrato/${id}/comprobante`, {
    method: "POST",
    headers: getAuthHeadersFormData(),
    body: formData,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error subiendo comprobante");
  }

  return res.json();
}

async function updateComprobante(id, payload) {
  const isFormData = payload instanceof FormData;
  const headers = isFormData ? getAuthHeadersFormData() : getAuthHeaders();
  const body = isFormData ? payload : JSON.stringify(payload);

  const res = await fetch(`${BASE}/comprobante/${id}`, {
    method: "PUT",
    headers,
    body,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error actualizando comprobante");
  }

  return res.json();
}

async function deleteContrato(id) {
  const res = await fetch(`${BASE}/contrato/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error eliminando contrato");
  return res.json();
}

async function updateAdminProfile(profileData) {
  const res = await fetch(`${BASE}/auth/profile`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(profileData),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error actualizando perfil");
  }
  return res.json();
}

// Comprobantes
async function getComprobantes() {
  const res = await fetch(`${BASE}/comprobante`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error obteniendo comprobantes");
  return res.json();
}

async function createComprobante(payload) {
  const isFormData = payload instanceof FormData;
  const headers = isFormData ? getAuthHeadersFormData() : getAuthHeaders();
  const body = isFormData ? payload : JSON.stringify(payload);

  const res = await fetch(`${BASE}/comprobante`, {
    method: "POST",
    headers: headers,
    body: body,
  });
  if (!res.ok) throw new Error("Error creando comprobante");
  return res.json();
}

export {
  getInquilinos,
  createInquilino,
  getLocales,
  getLocalById,
  createLocal,
  updateLocal,
  getContratos,
  createContrato,
  getContratoById,
  updateContrato,
  renewContrato,
  login,
  createReparacion,
  deleteInquilino,
  deleteLocal,
  getTenantByDni,
  getAssetUrl,
  uploadContratoComprobante,
  forgotPassword,
  resetPassword,
  deleteContrato,
  updateAdminProfile,
  getComprobantes,
  createComprobante,
  updateComprobante,
};
