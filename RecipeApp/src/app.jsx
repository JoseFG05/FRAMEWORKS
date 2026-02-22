import { useState, useEffect } from "react";


const VALID_CREDENTIALS = { username: "admin", password: "recetas123" };


const INITIAL_RECIPES = [
  {
    id: 1,
    title: "Pasta Carbonara",
    category: "Italiana",
    ingredients: [
      { name: "Spaghetti", amount: "400g" },
      { name: "Panceta", amount: "200g" },
      { name: "Huevos", amount: "4 unidades" },
      { name: "Queso Pecorino", amount: "100g" },
      { name: "Pimienta negra", amount: "al gusto" },
    ],
    steps: [
      "Hervir la pasta en agua con sal hasta al dente.",
      "Freír la panceta hasta dorar.",
      "Mezclar huevos con queso rallado.",
      "Mezclar pasta caliente con panceta, retirar del fuego.",
      "Agregar mezcla de huevo y revolver rápido.",
    ],
    comments: "No usar crema. El calor de la pasta cocina el huevo.",
    color: "#e8472a",
    variant: 0,
  },
  {
    id: 2,
    title: "Guacamole Clásico",
    category: "Mexicana",
    ingredients: [
      { name: "Aguacate", amount: "3 unidades" },
      { name: "Tomate", amount: "1 unidad" },
      { name: "Cebolla", amount: "½ unidad" },
      { name: "Cilantro", amount: "1 manojo" },
      { name: "Limón", amount: "2 unidades" },
    ],
    steps: [
      "Machacar aguacate en un tazón.",
      "Picar tomate, cebolla y cilantro finamente.",
      "Mezclar todo con jugo de limón.",
      "Sazonar con sal y pimienta.",
    ],
    comments: "Servir inmediatamente para evitar oxidación.",
    color: "#2d9e4f",
    variant: 1,
  },
  {
    id: 3,
    title: "Tiramisú",
    category: "Italiana",
    ingredients: [
      { name: "Mascarpone", amount: "500g" },
      { name: "Huevos", amount: "4 unidades" },
      { name: "Azúcar", amount: "100g" },
      { name: "Café espresso", amount: "300ml" },
      { name: "Bizcochos savoiardi", amount: "200g" },
      { name: "Cacao en polvo", amount: "al gusto" },
    ],
    steps: [
      "Separar yemas y claras.",
      "Batir yemas con azúcar hasta blanquear.",
      "Mezclar con mascarpone.",
      "Batir claras a punto nieve e incorporar.",
      "Mojar bizcochos en café y armar capas.",
      "Refrigerar 4 horas mínimo.",
    ],
    comments: "Usar huevos pasteurizados si se prefiere mayor seguridad.",
    color: "#8b5e3c",
    variant: 2,
  },
  {
    id: 4,
    title: "Ramen Tonkotsu",
    category: "Japonesa",
    ingredients: [
      { name: "Fideos ramen", amount: "200g" },
      { name: "Caldo de cerdo", amount: "1L" },
      { name: "Chashu (cerdo)", amount: "4 lonchas" },
      { name: "Huevo marinado", amount: "2 unidades" },
      { name: "Nori", amount: "2 hojas" },
      { name: "Cebolleta", amount: "al gusto" },
    ],
    steps: [
      "Hervir caldo de cerdo a fuego lento por 12 horas.",
      "Cocinar fideos según instrucciones.",
      "Calentar el caldo y sazonar con tare.",
      "Servir fideos en bowl con caldo.",
      "Añadir toppings: chashu, huevo, nori y cebolleta.",
    ],
    comments: "El caldo es el alma del ramen. No omitir el tiempo de cocción.",
    color: "#1a3a5c",
    variant: 3,
  },
];

// VARIANTE TARJETAS

// Variant 0: 
function RecipeCardV0({ recipe, onSelect, onEdit, onDelete }) {
  return (
    <div
      style={{
        background: recipe.color,
        borderRadius: "4px",
        maxWidth: "280px",
        maxHeight: "320px",
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
        fontFamily: "'Georgia', serif",
        boxShadow: "6px 6px 0px rgba(0,0,0,0.3)",
        transition: "transform 0.2s",
        flexShrink: 0,
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = "translate(-3px,-3px)")}
      onMouseLeave={e => (e.currentTarget.style.transform = "translate(0,0)")}
    >
      <div style={{ padding: "20px", color: "white" }}>
        <div style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", opacity: 0.8 }}>
          {recipe.category}
        </div>
        <h3
          style={{
            fontSize: "22px",
            fontWeight: "900",
            margin: "8px 0",
            lineHeight: 1.1,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {recipe.title}
        </h3>
        <div style={{ fontSize: "12px", opacity: 0.9, marginTop: "8px" }}>
          {recipe.ingredients.length} ingredientes · {recipe.steps.length} pasos
        </div>
        <div
          style={{
            fontSize: "11px",
            marginTop: "10px",
            opacity: 0.8,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {recipe.comments}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "rgba(0,0,0,0.3)",
          display: "flex",
          gap: "1px",
        }}
      >
        <button onClick={() => onSelect(recipe)} style={btnStyle("#ffffff20")}>👁 Ver</button>
        <button onClick={() => onEdit(recipe)} style={btnStyle("#ffffff20")}>✏️ Editar</button>
        <button onClick={() => onDelete(recipe.id)} style={btnStyle("#ff000030")}>🗑 Borrar</button>
      </div>
    </div>
  );
}

// Variant 1: 
function RecipeCardV1({ recipe, onSelect, onEdit, onDelete }) {
  return (
    <div
      style={{
        background: "#fafafa",
        border: `2px solid ${recipe.color}`,
        borderRadius: "12px",
        maxWidth: "280px",
        maxHeight: "320px",
        overflow: "hidden",
        fontFamily: "'Trebuchet MS', sans-serif",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        transition: "box-shadow 0.2s",
        flexShrink: 0,
      }}
    >
      <div style={{ borderBottom: `3px solid ${recipe.color}`, padding: "16px", background: "white" }}>
        <span style={{ background: recipe.color, color: "white", fontSize: "10px", padding: "2px 8px", borderRadius: "20px" }}>
          {recipe.category}
        </span>
        <h3
          style={{
            fontSize: "18px",
            fontWeight: "700",
            color: "#1a1a1a",
            margin: "8px 0 0",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {recipe.title}
        </h3>
      </div>
      <div style={{ padding: "12px 16px", fontSize: "12px", color: "#555" }}>
        <div>🧂 {recipe.ingredients.length} ingredientes</div>
        <div>📋 {recipe.steps.length} pasos</div>
        <div
          style={{
            marginTop: "8px",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            color: "#888",
            fontStyle: "italic",
          }}
        >
          "{recipe.comments}"
        </div>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #eee" }}>
        <button onClick={() => onSelect(recipe)} style={btnStyle2(recipe.color)}>Ver</button>
        <button onClick={() => onEdit(recipe)} style={btnStyle2("#888")}>Editar</button>
        <button onClick={() => onDelete(recipe.id)} style={btnStyle2("#e74c3c")}>Borrar</button>
      </div>
    </div>
  );
}

// Variant 2: 
function RecipeCardV2({ recipe, onSelect, onEdit, onDelete }) {
  return (
    <div
      style={{
        background: "#fef9f0",
        border: "3px double #8b6914",
        borderRadius: "2px",
        maxWidth: "280px",
        maxHeight: "320px",
        overflow: "hidden",
        fontFamily: "'Courier New', monospace",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          background: "#8b6914",
          color: "#fef9f0",
          padding: "10px 14px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "10px", letterSpacing: "2px" }}>✦ {recipe.category.toUpperCase()} ✦</div>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: "bold",
            margin: "4px 0 0",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {recipe.title}
        </h3>
      </div>
      <div style={{ padding: "12px", fontSize: "11px", color: "#5a3e1b" }}>
        <div style={{ borderBottom: "1px dashed #8b6914", paddingBottom: "6px", marginBottom: "6px" }}>
          Ingredientes: {recipe.ingredients.map(i => i.name).join(", ").substring(0, 60)}...
        </div>
        <div
          style={{
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          Nota: {recipe.comments}
        </div>
      </div>
      <div style={{ display: "flex", borderTop: "1px dashed #8b6914", background: "#fef0d0" }}>
        <button onClick={() => onSelect(recipe)} style={btnStyle3()}>Ver</button>
        <button onClick={() => onEdit(recipe)} style={btnStyle3()}>Editar</button>
        <button onClick={() => onDelete(recipe.id)} style={btnStyle3()}>Borrar</button>
      </div>
    </div>
  );
}

// Variant 3:
function RecipeCardV3({ recipe, onSelect, onEdit, onDelete }) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        border: `1px solid ${recipe.color}40`,
        borderRadius: "16px",
        maxWidth: "280px",
        maxHeight: "320px",
        overflow: "hidden",
        fontFamily: "'Verdana', sans-serif",
        boxShadow: `0 0 20px ${recipe.color}30`,
        flexShrink: 0,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: `linear-gradient(90deg, ${recipe.color}, transparent)`,
        }}
      />
      <div style={{ padding: "18px" }}>
        <div style={{ fontSize: "9px", color: recipe.color, letterSpacing: "2px", textTransform: "uppercase" }}>
          ▸ {recipe.category}
        </div>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: "800",
            color: "white",
            margin: "6px 0 10px",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {recipe.title}
        </h3>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <span style={{ background: `${recipe.color}20`, color: recipe.color, fontSize: "10px", padding: "3px 8px", borderRadius: "4px" }}>
            {recipe.ingredients.length} ingredientes
          </span>
          <span style={{ background: "#ffffff10", color: "#aaa", fontSize: "10px", padding: "3px 8px", borderRadius: "4px" }}>
            {recipe.steps.length} pasos
          </span>
        </div>
        <p
          style={{
            color: "#888",
            fontSize: "11px",
            marginTop: "10px",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {recipe.comments}
        </p>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #ffffff10" }}>
        <button onClick={() => onSelect(recipe)} style={btnStyle4(recipe.color)}>Ver</button>
        <button onClick={() => onEdit(recipe)} style={btnStyle4("#ffffff30")}>Editar</button>
        <button onClick={() => onDelete(recipe.id)} style={btnStyle4("#ff444430")}>Borrar</button>
      </div>
    </div>
  );
}

// Button style 
const btnStyle = (bg) => ({
  flex: 1,
  background: bg,
  border: "none",
  color: "white",
  padding: "8px 4px",
  cursor: "pointer",
  fontSize: "11px",
});
const btnStyle2 = (color) => ({
  flex: 1,
  background: "none",
  border: "none",
  color: color,
  padding: "10px 4px",
  cursor: "pointer",
  fontSize: "12px",
  fontWeight: "600",
});
const btnStyle3 = () => ({
  flex: 1,
  background: "none",
  border: "none",
  color: "#5a3e1b",
  padding: "8px 4px",
  cursor: "pointer",
  fontSize: "11px",
  fontFamily: "'Courier New', monospace",
});
const btnStyle4 = (bg) => ({
  flex: 1,
  background: bg,
  border: "none",
  color: "white",
  padding: "10px 4px",
  cursor: "pointer",
  fontSize: "11px",
});

const VARIANTS = [RecipeCardV0, RecipeCardV1, RecipeCardV2, RecipeCardV3];
const VARIANT_NAMES = ["Revista", "Minimalista", "Retro", "Oscuro"];
const VARIANT_COLORS = ["#e8472a", "#2d9e4f", "#8b6914", "#4a90e2"];

// POPUP RECETAS
function RecipePopup({ recipe, onClose }) {
  if (!recipe) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white",
          borderRadius: "16px",
          maxWidth: "600px",
          width: "100%",
          maxHeight: "85vh",
          overflowY: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
          fontFamily: "'Georgia', serif",
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ background: recipe.color, borderRadius: "16px 16px 0 0", padding: "24px", color: "white" }}>
          <div style={{ fontSize: "11px", letterSpacing: "2px", opacity: 0.8 }}>{recipe.category.toUpperCase()}</div>
          <h2 style={{ fontSize: "28px", margin: "6px 0 0", fontWeight: "900" }}>{recipe.title}</h2>
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "16px",
              right: "20px",
              background: "rgba(255,255,255,0.2)",
              border: "none",
              borderRadius: "50%",
              color: "white",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ padding: "24px" }}>
          <Section title="🧂 Ingredientes">
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "#f5f5f5" }}>
                  <th style={thStyle}>Ingrediente</th>
                  <th style={thStyle}>Cantidad</th>
                </tr>
              </thead>
              <tbody>
                {recipe.ingredients.map((ing, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={tdStyle}>{ing.name}</td>
                    <td style={{ ...tdStyle, color: recipe.color, fontWeight: "bold" }}>{ing.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>
          <Section title="📋 Pasos a seguir">
            <ol style={{ paddingLeft: "20px", margin: 0 }}>
              {recipe.steps.map((step, i) => (
                <li key={i} style={{ marginBottom: "10px", fontSize: "14px", lineHeight: "1.6", color: "#333" }}>
                  {step}
                </li>
              ))}
            </ol>
          </Section>
          {recipe.comments && (
            <Section title="💬 Comentarios extras">
              <div
                style={{
                  background: "#fffbea",
                  border: "1px solid #f0d060",
                  borderRadius: "8px",
                  padding: "14px",
                  fontSize: "14px",
                  color: "#7a6000",
                  fontStyle: "italic",
                  lineHeight: "1.6",
                }}
              >
                {recipe.comments}
              </div>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: "24px" }}>
      <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#1a1a1a", marginBottom: "12px", fontFamily: "'Trebuchet MS', sans-serif" }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

const thStyle = { textAlign: "left", padding: "8px 12px", fontWeight: "700", fontSize: "12px", color: "#666" };
const tdStyle = { padding: "10px 12px" };

// FORM RECETA
function RecipeForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial || {
      title: "",
      category: "",
      ingredients: [{ name: "", amount: "" }],
      steps: [""],
      comments: "",
      color: "#e8472a",
      variant: 0,
    }
  );

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const updateIngredient = (i, field, val) => {
    const ings = [...form.ingredients];
    ings[i] = { ...ings[i], [field]: val };
    set("ingredients", ings);
  };

  const updateStep = (i, val) => {
    const steps = [...form.steps];
    steps[i] = val;
    set("steps", steps);
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "inherit",
    boxSizing: "border-box",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle = { display: "block", fontSize: "12px", fontWeight: "700", color: "#555", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "1px" };

  return (
    <div style={{ maxWidth: "640px", margin: "0 auto", padding: "24px", fontFamily: "'Trebuchet MS', sans-serif" }}>
      <h2 style={{ marginTop: 0, fontSize: "22px", color: "#1a1a1a" }}>{initial ? "Editar Receta" : "Nueva Receta"}</h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
        <div>
          <label style={labelStyle}>Título</label>
          <input style={inputStyle} value={form.title} onChange={e => set("title", e.target.value)} placeholder="Nombre de la receta" />
        </div>
        <div>
          <label style={labelStyle}>Categoría</label>
          <input style={inputStyle} value={form.category} onChange={e => set("category", e.target.value)} placeholder="Italiana, Mexicana..." />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
        <div>
          <label style={labelStyle}>Color</label>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input type="color" value={form.color} onChange={e => set("color", e.target.value)} style={{ width: "48px", height: "40px", border: "2px solid #e0e0e0", borderRadius: "8px", cursor: "pointer" }} />
            <span style={{ fontSize: "13px", color: "#888" }}>Color de la tarjeta</span>
          </div>
        </div>
        <div>
          <label style={labelStyle}>Estilo de tarjeta</label>
          <div style={{ display: "flex", gap: "6px" }}>
            {VARIANT_NAMES.map((name, i) => (
              <button
                key={i}
                onClick={() => set("variant", i)}
                style={{
                  flex: 1,
                  padding: "8px 4px",
                  background: form.variant === i ? VARIANT_COLORS[i] : "#f0f0f0",
                  color: form.variant === i ? "white" : "#666",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "10px",
                  cursor: "pointer",
                  fontWeight: form.variant === i ? "700" : "400",
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle}>Ingredientes</label>
        {form.ingredients.map((ing, i) => (
          <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
            <input
              style={{ ...inputStyle, flex: 2 }}
              value={ing.name}
              onChange={e => updateIngredient(i, "name", e.target.value)}
              placeholder="Ingrediente"
            />
            <input
              style={{ ...inputStyle, flex: 1 }}
              value={ing.amount}
              onChange={e => updateIngredient(i, "amount", e.target.value)}
              placeholder="Cantidad"
            />
            <button
              onClick={() => set("ingredients", form.ingredients.filter((_, j) => j !== i))}
              style={{ background: "#fee", border: "2px solid #fcc", borderRadius: "8px", padding: "0 12px", cursor: "pointer", color: "#c00" }}
            >
              ✕
            </button>
          </div>
        ))}
        <button
          onClick={() => set("ingredients", [...form.ingredients, { name: "", amount: "" }])}
          style={{ background: "#f0f9ff", border: "2px dashed #90caf9", borderRadius: "8px", padding: "10px 20px", cursor: "pointer", color: "#1976d2", fontSize: "13px", width: "100%" }}
        >
          + Agregar ingrediente
        </button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle}>Pasos a seguir</label>
        {form.steps.map((step, i) => (
          <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px", alignItems: "flex-start" }}>
            <span style={{ minWidth: "28px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", background: form.color, color: "white", borderRadius: "50%", fontSize: "13px", fontWeight: "bold" }}>
              {i + 1}
            </span>
            <textarea
              style={{ ...inputStyle, resize: "vertical", minHeight: "60px" }}
              value={step}
              onChange={e => updateStep(i, e.target.value)}
              placeholder={`Paso ${i + 1}...`}
            />
            <button
              onClick={() => set("steps", form.steps.filter((_, j) => j !== i))}
              style={{ background: "#fee", border: "2px solid #fcc", borderRadius: "8px", padding: "8px 12px", cursor: "pointer", color: "#c00", marginTop: "2px" }}
            >
              ✕
            </button>
          </div>
        ))}
        <button
          onClick={() => set("steps", [...form.steps, ""])}
          style={{ background: "#f0f9ff", border: "2px dashed #90caf9", borderRadius: "8px", padding: "10px 20px", cursor: "pointer", color: "#1976d2", fontSize: "13px", width: "100%" }}
        >
          + Agregar paso
        </button>
      </div>

      <div style={{ marginBottom: "24px" }}>
        <label style={labelStyle}>Comentarios extras</label>
        <textarea
          style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }}
          value={form.comments}
          onChange={e => set("comments", e.target.value)}
          placeholder="Tips, variaciones, notas importantes..."
        />
      </div>

      <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
        <button
          onClick={onCancel}
          style={{ padding: "12px 24px", background: "white", border: "2px solid #ddd", borderRadius: "10px", cursor: "pointer", fontSize: "14px", fontWeight: "600", color: "#555" }}
        >
          Cancelar
        </button>
        <button
          onClick={() => onSave(form)}
          style={{ padding: "12px 28px", background: form.color, border: "none", borderRadius: "10px", cursor: "pointer", fontSize: "14px", fontWeight: "700", color: "white" }}
        >
          {initial ? "Guardar cambios" : "Crear receta"}
        </button>
      </div>
    </div>
  );
}

//  LOGIN 
function Login({ onLogin, error }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        fontFamily: "'Trebuchet MS', sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "48px",
          maxWidth: "400px",
          width: "90%",
          boxShadow: "0 30px 80px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "48px", marginBottom: "8px" }}>🍳</div>
          <h1 style={{ fontSize: "26px", fontWeight: "900", color: "#1a1a1a", margin: 0 }}>RecetApp</h1>
          <p style={{ color: "#888", marginTop: "8px", fontSize: "14px" }}>Ingresá tus credenciales para continuar</p>
        </div>
        {error && (
          <div style={{ background: "#fff0f0", border: "1px solid #fcc", borderRadius: "8px", padding: "12px", marginBottom: "16px", color: "#c00", fontSize: "13px", textAlign: "center" }}>
            ❌ {error}
          </div>
        )}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#555", marginBottom: "6px" }}>USUARIO</label>
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="admin"
            style={{ width: "100%", padding: "12px 16px", border: "2px solid #e0e0e0", borderRadius: "10px", fontSize: "15px", boxSizing: "border-box", outline: "none" }}
          />
        </div>
        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#555", marginBottom: "6px" }}>CONTRASEÑA</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            onKeyDown={e => e.key === "Enter" && onLogin(username, password)}
            style={{ width: "100%", padding: "12px 16px", border: "2px solid #e0e0e0", borderRadius: "10px", fontSize: "15px", boxSizing: "border-box", outline: "none" }}
          />
        </div>
        <button
          onClick={() => onLogin(username, password)}
          style={{ width: "100%", padding: "14px", background: "#e8472a", border: "none", borderRadius: "10px", color: "white", fontSize: "16px", fontWeight: "800", cursor: "pointer", letterSpacing: "1px" }}
        >
          INGRESAR
        </button>
        <p style={{ textAlign: "center", color: "#aaa", fontSize: "12px", marginTop: "16px" }}>
          Usuario: <strong>admin</strong> · Contraseña: <strong>recetas123</strong>
        </p>
      </div>
    </div>
  );
}

// MAIN APP 
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [authError, setAuthError] = useState("");
  const [recipes, setRecipes] = useState(INITIAL_RECIPES);
  const [view, setView] = useState("list"); // list | create | edit
  const [editing, setEditing] = useState(null);
  const [selected, setSelected] = useState(null);
  const [filterVariant, setFilterVariant] = useState(-1);
  const [search, setSearch] = useState("");

  const handleLogin = (username, password) => {
    if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
      setLoggedIn(true);
      setAuthError("");
    } else {
      setAuthError("Usuario o contraseña incorrectos.");
    }
  };

  const handleSave = (form) => {
    if (editing) {
      setRecipes(rs => rs.map(r => r.id === editing.id ? { ...form, id: editing.id } : r));
    } else {
      setRecipes(rs => [...rs, { ...form, id: Date.now() }]);
    }
    setView("list");
    setEditing(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Borrar esta receta?")) {
      setRecipes(rs => rs.filter(r => r.id !== id));
    }
  };

  const handleEdit = (recipe) => {
    setEditing(recipe);
    setView("edit");
  };

  const filtered = recipes.filter(r => {
    const matchVariant = filterVariant === -1 || r.variant === filterVariant;
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.category.toLowerCase().includes(search.toLowerCase());
    return matchVariant && matchSearch;
  });

  if (!loggedIn) return <Login onLogin={handleLogin} error={authError} />;

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5", fontFamily: "'Trebuchet MS', sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#1a1a2e", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 12px rgba(0,0,0,0.3)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "28px" }}>🍳</span>
          <span style={{ color: "white", fontSize: "22px", fontWeight: "900", letterSpacing: "1px" }}>RecetApp</span>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {view === "list" && (
            <button
              onClick={() => { setEditing(null); setView("create"); }}
              style={{ background: "#e8472a", border: "none", color: "white", padding: "10px 20px", borderRadius: "8px", fontWeight: "700", cursor: "pointer", fontSize: "14px" }}
            >
              + Nueva Receta
            </button>
          )}
          <button
            onClick={() => setLoggedIn(false)}
            style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", padding: "10px 16px", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}
          >
            Salir
          </button>
        </div>
      </div>

      {/* Content */}
      {view === "list" && (
        <div style={{ padding: "32px" }}>
          {/* Filters */}
          <div style={{ display: "flex", gap: "12px", marginBottom: "28px", flexWrap: "wrap", alignItems: "center" }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="🔍 Buscar recetas..."
              style={{ padding: "10px 16px", border: "2px solid #e0e0e0", borderRadius: "10px", fontSize: "14px", outline: "none", minWidth: "220px" }}
            />
            <div style={{ display: "flex", gap: "6px" }}>
              <FilterBtn active={filterVariant === -1} onClick={() => setFilterVariant(-1)} label="Todos" />
              {VARIANT_NAMES.map((name, i) => (
                <FilterBtn key={i} active={filterVariant === i} onClick={() => setFilterVariant(i)} label={name} color={VARIANT_COLORS[i]} />
              ))}
            </div>
            <span style={{ color: "#888", fontSize: "13px", marginLeft: "auto" }}>{filtered.length} receta{filtered.length !== 1 ? "s" : ""}</span>
          </div>

          {/* Cards */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px", color: "#aaa" }}>
              <div style={{ fontSize: "48px" }}>🍽️</div>
              <p>No hay recetas. ¡Creá la primera!</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              {filtered.map(recipe => {
                const CardComponent = VARIANTS[recipe.variant % VARIANTS.length];
                return (
                  <CardComponent
                    key={recipe.id}
                    recipe={recipe}
                    onSelect={setSelected}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}

      {(view === "create" || view === "edit") && (
        <RecipeForm
          initial={editing}
          onSave={handleSave}
          onCancel={() => { setView("list"); setEditing(null); }}
        />
      )}

      <RecipePopup recipe={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

function FilterBtn({ active, onClick, label, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 16px",
        background: active ? (color || "#1a1a2e") : "white",
        color: active ? "white" : "#555",
        border: `2px solid ${active ? (color || "#1a1a2e") : "#e0e0e0"}`,
        borderRadius: "20px",
        cursor: "pointer",
        fontSize: "13px",
        fontWeight: active ? "700" : "400",
        transition: "all 0.2s",
      }}
    >
      {label}
    </button>
  );
}