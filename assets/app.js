const { useState, useEffect, useMemo } = React;

const featuredGuides = [
  {
    id: "budget",
    title: "Balanced 1080p Build 2024",
    category: "Budget",
    budgetRange: "$900-1100",
    description: "All the essentials for fluid esports and starter creation workflows.",
    level: "Beginner",
    time: "4h",
    views: 18240,
    badge: "1080p esports",
  },
  {
    id: "mid",
    title: "1440p Creator Build 2024",
    category: "Mid-Range",
    budgetRange: "$1500-1900",
    description: "Handles 1440p ultra gaming plus multi-layer projects.",
    level: "Intermediate",
    time: "5h",
    views: 31400,
    badge: "1440p high",
    featured: true,
  },
  {
    id: "high",
    title: "4K Flagship Build 2024",
    category: "High-End",
    budgetRange: "$3100-3600",
    description: "Designed for 4K maxed gameplay and workstation-class tasks.",
    level: "Advanced",
    time: "6h",
    views: 21560,
    badge: "4K / creator",
  },
];

const newsArticles = [
  { id: "rtx-4070-dlss3", title: "RTX 4070 gets DLSS 3.5 path tracing uplift", source: "NVIDIA Blog", url: "https://blogs.nvidia.com/blog/2023/08/22/dlss-3-5-ray-reconstruction/", related: "NVIDIA RTX 4070" },
  { id: "rtx-4080-firmware", title: "RTX 4080 firmware update improves fan curves and idle draw", source: "Guru3D", url: "https://www.guru3d.com/", related: "NVIDIA RTX 4080" },
  { id: "ryzen-7700x-agesa", title: "Ryzen 7 7700X gains better memory stability with new AGESA", source: "AnandTech", url: "https://www.anandtech.com/", related: "AMD Ryzen 7 7700X" },
  { id: "intel-13600k-microcode", title: "Intel 13th Gen microcode update tweaks efficiency cores", source: "Intel Community", url: "https://community.intel.com/", related: "Intel Core i5-13600K" },
  { id: "pcie-4-ssd-firmware", title: "PCIe 4.0 NVMe drives see firmware boosts for sustained writes", source: "ServeTheHome", url: "https://www.servethehome.com/", related: "NVMe Storage" },
];

const useCaseDescriptions = {
  gaming: "High-FPS esports and AAA titles",
  content_creation: "Streaming, rendering, multitasking",
  workstation: "CAD, simulation, scientific workloads",
  video_editing: "Premiere, Resolve, heavy timelines",
  digital_art: "3D sculpting, illustration, animation",
  music_production: "DAWs, plugins, multi-track sessions",
};

const tierBudgets = {
  budget: 1000,
  mid: 1700,
  high: 3400,
};

const tierLabels = {
  budget: "Entry ($900-1100)",
  mid: "Mid ($1500-1900)",
  high: "Flagship ($3100-3600)",
};

const tierKeyMap = {
  budget: "entry",
  mid: "mid",
  high: "high",
};

const SAVED_KEY = "pcbuildpro_saved_builds";

const routes = {
  HOME: "#/",
  USE_CASES: "#/use-cases",
  COMPONENTS: "#/components",
  PLANNER: "#/planner",
  BUILD: "#/build",
  NEWS: "#/news",
  CUSTOM_NEWS: "#/custom-news",
  SAVED: "#/saved",
};

const defaultCategories = ["gpu", "cpu", "ram", "storage", "motherboard", "cooler", "case", "psu"];

const formatUseCaseLabel = (slug = "") =>
  slug
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const currency = (value) => `$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

const formatUseCaseList = (list = []) =>
  list.map((name) => formatUseCaseLabel(name)).join(", ");

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash || routes.HOME);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash || routes.HOME);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const push = (h) => {
    window.location.hash = h;
  };
  return [hash, push];
}

function Nav({ current, onNav }) {
  const links = [
    { label: "Home", hash: routes.HOME },
    { label: "Use Cases", hash: routes.USE_CASES },
    { label: "Components", hash: routes.COMPONENTS },
    { label: "Budget Calculator", hash: routes.PLANNER },
    { label: "News", hash: routes.NEWS },
    { label: "Custom News", hash: routes.CUSTOM_NEWS },
    { label: "Saved Builds", hash: routes.SAVED },
  ];

  const [search, setSearch] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const q = search.trim().toLowerCase();
    if (!q) return;
    if (q.includes("component")) onNav(routes.COMPONENTS);
    else if (q.includes("news")) onNav(routes.NEWS);
    else if (q.includes("saved")) onNav(routes.SAVED);
    else onNav(routes.USE_CASES);
  };

  return (
    <div className="nav">
      <div className="nav-left">
        <span className="logo">PCBuildPro</span>
        <div className="nav-links">
          {links.map((link) => (
            <a
              key={link.hash}
              className={`nav-link ${current === link.hash ? "active" : ""}`}
              onClick={() => onNav(link.hash)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <form className="search" onSubmit={onSubmit}>
        <input
          className="search-input"
          placeholder="Search components, news, saved builds"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>
    </div>
  );
}

function Home({ onJumpToGuides, onPickTier }) {
  return (
    <div className="stack">
      <div className="hero">
        <div className="stack" style={{ gap: 16, alignItems: "center", textAlign: "center" }}>
          <h1>
            Build Your <span className="accent">Ultimate</span>
            <br />
            Gaming PC
          </h1>
          <p className="hero-sub">
            Start with realistic budgets, match your use case, and generate a full PC bill of materials with confidence.
          </p>
          <div className="flex" style={{ justifyContent: "center" }}>
            <button className="btn primary lg" onClick={onJumpToGuides}>
              Start Building Now
            </button>
            <button className="btn ghost lg" onClick={onJumpToGuides}>
              View Featured Guides
            </button>
          </div>
        </div>
      </div>

      <div id="featured-guides" className="stack" style={{ gap: 6, textAlign: "center", marginTop: 10 }}>
        <h2 className="section-title" style={{ fontSize: 28, fontFamily: "Orbitron, Inter, sans-serif" }}>
          Featured Build Guides
        </h2>
        <p className="muted">
          Complete builds for every budget - from $900 starter rigs to $3600 flagship battlestations.
        </p>
      </div>
      <div className="featured-cards">
        {featuredGuides.map((guide) => (
          <div key={guide.id} className={`featured-card ${guide.id}`}>
            {guide.featured && <div className="most-popular">Most Popular</div>}
            <div className="pill-row-wrap">
              <span className="pill">{guide.category}</span>
            </div>
            <div className="featured-price">{guide.budgetRange}</div>
            <div className="featured-title">{guide.title}</div>
            <p className="muted">{guide.description}</p>
            <div className="featured-meta">
              <span>{guide.level}</span>
              <span>{guide.time}</span>
            </div>
            <div className="featured-meta">
              <span>{guide.views.toLocaleString()} views</span>
            </div>
            <button className="btn primary" style={{ marginTop: 10 }} onClick={() => onPickTier(guide.id)}>
              Start Build
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComponentsTable({ components }) {
  return (
    <div className="stack">
      <h2 className="section-title">Component Catalog Anchors</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Price (USD)</th>
            <th>Tags</th>
          </tr>
        </thead>
        <tbody>
          {components.map((c) => (
            <tr key={`${c.type}-${c.name}`}>
              <td>{c.name}</td>
              <td className="muted">{c.type.toUpperCase()}</td>
              <td>{currency(c.price)}</td>
              <td className="muted">{c.tags?.join(", ") || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function UseCaseGrid({ matrix, onSelect }) {
  if (!matrix) return <div className="card">Loading use cases...</div>;
  const entries = Object.values(matrix.use_cases || {});
  return (
    <div className="stack">
      <h2 className="section-title">Use Case Library</h2>
      <p className="muted">Pick a use case to learn how the budget shifts across PC parts.</p>
      <div className="use-case-grid">
        {entries.map((useCase) => (
          <div key={useCase.name} className="card stack">
            <h3>{formatUseCaseLabel(useCase.name)}</h3>
            <div className="muted">
              GPU {useCase.budget_allocation_percent.gpu}% · CPU {useCase.budget_allocation_percent.cpu}% · RAM {useCase.budget_allocation_percent.ram}%
            </div>
            <div className="flex tier-pill-row">
              {featuredGuides.map((tier) => (
                <button key={tier.id} className="btn secondary" onClick={() => onSelect(tier.id, useCase.name)}>
                  {tier.category}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UseCaseModal({ open, matrix, tier, selected = [], onToggle, onConfirm, onClose }) {
  if (!open) return null;
  const entries = Object.values(matrix?.use_cases || {});
  const isActive = (slug) => selected.includes(slug);
  return (
    <div className="modal-backdrop">
      <div className="modal stack use-case-modal">
        <h3>Select use cases</h3>
        <p className="muted">Pick one or more scenarios for this tier.</p>
        {!matrix && <p className="muted">Loading use case matrix...</p>}
        <div className="use-case-grid mini">
          {entries.map((useCase) => {
            const label = formatUseCaseLabel(useCase.name);
            const desc = useCaseDescriptions[useCase.name] || `${label} workflows`;
            const active = isActive(useCase.name);
            return (
              <button
                key={useCase.name}
                className={`card use-case-option ${active ? "selected" : ""}`}
                onClick={() => onToggle(useCase.name)}
              >
                <strong>{label}</strong>
                <span className="muted">{desc}</span>
              </button>
            );
          })}
        </div>
        <div className="flex" style={{ justifyContent: "space-between" }}>
          <button className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn" disabled={!selected.length} onClick={onConfirm}>
            Generate build
          </button>
        </div>
      </div>
    </div>
  );
}

function UseCasePlanner({ matrix, onBuild }) {
  const useCaseEntries = useMemo(() => Object.values(matrix?.use_cases || {}), [matrix]);
  const [tier, setTier] = useState("mid");
  const [useCase, setUseCase] = useState(useCaseEntries[0]?.name || "gaming");

  useEffect(() => {
    if (useCaseEntries.length && !useCaseEntries.find((entry) => entry.name === useCase)) {
      setUseCase(useCaseEntries[0].name);
    }
  }, [useCaseEntries, useCase]);

  const canGenerate = matrix && useCaseEntries.length;

  return (
    <div className="stack">
      <h2 className="section-title">Use Case Planner</h2>
      <div className="card stack">
        <div className="stack">
          <label>Choose your performance tier</label>
          <div className="flex tier-pill-row">
            {featuredGuides.map((g) => (
              <button
                key={g.id}
                className={`btn secondary ${tier === g.id ? "active" : ""}`}
                onClick={() => setTier(g.id)}
              >
                {g.category}
              </button>
            ))}
          </div>
        </div>
        <div className="stack">
          <label>Pick a use case</label>
          <div className="use-case-grid mini">
            {useCaseEntries.map((entry) => (
              <button
                key={entry.name}
                className={`card use-case-option ${useCase === entry.name ? "selected" : ""}`}
                onClick={() => setUseCase(entry.name)}
              >
                <strong>{formatUseCaseLabel(entry.name)}</strong>
                <span className="muted">
                  GPU {entry.budget_allocation_percent.gpu}% · CPU {entry.budget_allocation_percent.cpu}% · RAM {entry.budget_allocation_percent.ram}%
                </span>
              </button>
            ))}
          </div>
        </div>
        <button className="btn" disabled={!canGenerate} onClick={() => onBuild(useCase, tier)}>
          Generate parts list
        </button>
      </div>
    </div>
  );
}

function BuildResult({ build, onBack, onSave }) {
  if (!build) return null;
  const palette = build.tier === "budget" ? "green" : build.tier === "mid" ? "blue" : "red";
  const sets = build.parts?.length
    ? [{ useCaseLabel: build.summaryLabel || formatUseCaseList(build.useCases), parts: build.parts }]
    : build.builds || [];
  if (!sets.length) return null;
  const combinedTotal = sets.reduce(
    (sum, set) => sum + set.parts.reduce((subtotal, part) => subtotal + (part.price || 0), 0),
    0
  );
  const summary =
    build.summaryLabel || formatUseCaseList(build.useCases || sets.map((set) => set.useCase || set.useCaseLabel));
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  return (
    <div className="stack">
      <button className="btn secondary" onClick={onBack}>
        &lt; Back to planner
      </button>
      <div className="hero">
        <div className="pill" style={{ justifyContent: "center" }}>
          Build Complete!
        </div>
        <h1>{summary}</h1>
        <div className={`pill ${palette}`}>
          {tierLabels[build.tier]} · {currency(combinedTotal)}
        </div>
        <div className="muted" style={{ marginTop: 8 }}>
          Budget anchor: {currency(build.budget || combinedTotal)}
        </div>
      </div>
      <div className="flex" style={{ justifyContent: "flex-start" }}>
        <button className="btn primary" onClick={() => setIsSaving(true)}>
          Save this build
        </button>
        {feedback && <span className="muted">{feedback}</span>}
      </div>
      {sets.map((set, idx) => {
        const total = set.parts.reduce((sum, part) => sum + (part.price || 0), 0);
        return (
          <div className="card" key={set.useCase || set.useCaseLabel || idx}>
            <h3>
              {set.useCaseLabel} ? {currency(total)}
            </h3>
            <table className="table">
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {set.parts.map((part, index) => (
                  <tr key={`${set.useCase || set.useCaseLabel || "combined"}-${part.category}-${index}`}>
                    <td>{part.name}</td>
                    <td className="muted">{part.category}</td>
                    <td>{currency(part.price || 0)}</td>
                    <td className="muted">{part.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
      {isSaving && (
        <SaveBuildModal
          defaultName={`${summary} · ${tierLabels[build.tier]}`}
          onClose={() => setIsSaving(false)}
          onSave={(name) => {
            onSave?.(name);
            setFeedback("Build saved locally.");
            setIsSaving(false);
            setTimeout(() => setFeedback(""), 2500);
          }}
        />
      )}
    </div>
  );
}

function SaveBuildModal({ onClose, onSave, defaultName }) {
  const [name, setName] = useState(defaultName || "My PC Build");
  const [error, setError] = useState("");
  const handleSave = () => {
    if (!name.trim()) {
      setError("Please enter a name.");
      return;
    }
    onSave(name.trim());
  };
  return (
    <div className="modal-backdrop">
      <div className="modal stack">
        <h3>Save this build</h3>
        <p className="muted">Give your build a name so you can revisit it later.</p>
        <input
          className="input-field"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          placeholder="e.g. Studio Workstation"
        />
        {error && <span style={{ color: "#fca5a5", fontSize: 13 }}>{error}</span>}
        <div className="flex" style={{ justifyContent: "flex-end" }}>
          <button className="btn secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn" onClick={handleSave}>
            Save build
          </button>
        </div>
      </div>
    </div>
  );
}

function getSavedUseCaseSummary(entry) {
  if (!entry?.build) return "";
  if (entry.build.summaryLabel) return entry.build.summaryLabel;
  if (entry.build.useCases?.length) return formatUseCaseList(entry.build.useCases);
  if (entry.build.useCase) return formatUseCaseLabel(entry.build.useCase);
  const fallback = entry.build.builds?.map((set) => set.useCase).filter(Boolean);
  if (fallback?.length) return formatUseCaseList(fallback);
  return "Custom build";
}

function SavedBuilds({ builds, onDelete, onLoad }) {
  return (
    <div className="stack">
      <h2 className="section-title">Saved Builds</h2>
      {builds.length === 0 ? (
        <div className="card">
          <p className="muted">No saved builds yet. Generate a build and tap "Save this build".</p>
        </div>
      ) : (
        <div className="saved-grid">
          {builds.map((entry) => (
            <div className="saved-card" key={entry.id}>
              <div className="saved-header">
                <strong>{entry.name}</strong>
                <button className="btn secondary" onClick={() => onLoad(entry)}>
                  Load build
                </button>
              </div>
              <div className="saved-meta">
                <span>{getSavedUseCaseSummary(entry)}</span>
                <span>{tierLabels[entry.build.tier] || "Custom tier"}</span>
              </div>
              <div className="saved-meta">
                <span>Saved: {new Date(entry.createdAt).toLocaleString()}</span>
              </div>
              <button className="btn secondary danger" onClick={() => onDelete(entry.id)} style={{ marginTop: 10 }}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function News({ articles }) {
  return (
    <div className="stack">
      <h2 className="section-title">Component News</h2>
      <p className="muted">Latest features, firmware updates, and pricing trends for key parts.</p>
      <div className="grid cards">
        {articles.map((item) => (
          <div className="card stack" key={item.id}>
            <div className="flex" style={{ justifyContent: "space-between" }}>
              <span className="badge">{item.source}</span>
              <span className="badge">{item.related}</span>
            </div>
            <h3>{item.title}</h3>
            <a className="btn secondary" href={item.url} target="_blank" rel="noreferrer">
              Open link
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

function CustomNews({ articles }) {
  return (
    <div className="stack">
      <h2 className="section-title">Custom Optimization News</h2>
      <p className="muted">In-house dispatches about squeezing more performance, efficiency, and stability from your builds.</p>
      <div className="grid cards">
        {articles.map((item) => (
          <div className="card stack" key={item.id}>
            <div className="flex" style={{ justifyContent: "space-between" }}>
              <span className="badge">{item.source}</span>
              <span className="badge">{item.tags?.join(", ") || "Custom"}</span>
            </div>
            <h3>{item.title}</h3>
            <p className="muted">{item.summary}</p>
            {item.link && (
              <a className="btn secondary" href={item.link} target="_blank" rel="noreferrer">
                Read more
              </a>
            )}
          </div>
        ))}
        {!articles.length && <div className="card">No custom news published yet.</div>}
      </div>
    </div>
  );
}

function generateCombinedBuild(matrix, useCaseKeys = [], tierId) {
  if (!matrix || !useCaseKeys?.length) return null;
  const tierKey = tierKeyMap[tierId] || "mid";
  const tierBudget = tierBudgets[tierId] || 1700;
  const categories = matrix.dimensions?.categories || defaultCategories;
  const catalog = matrix.catalog || {};
  const uniqueKeys = [...new Set(useCaseKeys)].filter((key) => matrix.use_cases?.[key]);
  if (!uniqueKeys.length) return null;

  const allocations = {};
  uniqueKeys.forEach((key) => {
    const useCase = matrix.use_cases[key];
    categories.forEach((category) => {
      const percent = useCase.budget_allocation_percent?.[category];
      if (percent == null) return;
      allocations[category] = Math.max(allocations[category] ?? 0, percent);
    });
  });
  const defaultPercent = Math.round(100 / categories.length) || 0;

  const parts = categories.map((category) => {
    const allocationPercent = allocations[category] ?? defaultPercent;
    const allocatedBudget = Math.round((tierBudget * allocationPercent) / 100);
    const candidateIds = uniqueKeys
      .map((key) => matrix.use_cases[key].options_by_tier?.[tierKey]?.[category])
      .filter(Boolean);
    let component = null;
    candidateIds.forEach((componentId) => {
      const found = catalog[category]?.find((item) => item.id === componentId);
      if (!found) return;
      const price = found.price_usd?.min || 0;
      const current = component?.price_usd?.min || 0;
      if (!component || price > current) component = found;
    });
    const displayName = component?.name || `${category.toUpperCase()} recommendation`;
    const price = component?.price_usd?.min ?? allocatedBudget;
    const reasonParts = [`Max allocation ${allocationPercent}% (~${currency(allocatedBudget)})`];
    if (component) reasonParts.push(`Selected: ${component.name}`);
    return {
      id: component?.id,
      category: category.toUpperCase(),
      name: displayName,
      price,
      reason: `${reasonParts.join(". ")}.`,
    };
  });

  return {
    tier: tierId,
    budget: tierBudget,
    useCases: uniqueKeys,
    summaryLabel: formatUseCaseList(uniqueKeys),
    parts,
  };
}

function flattenCatalog(matrix) {
  if (!matrix?.catalog) return [];
  const list = [];
  Object.entries(matrix.catalog).forEach(([category, items]) => {
    items.forEach((item) => {
      list.push({
        type: category,
        name: item.name,
        price: item.price_usd?.min || 0,
        tags: item.tags || [],
      });
    });
  });
  return list;
}

function App() {
  const [hash, navigate] = useHashRoute();
  const [matrix, setMatrix] = useState(null);
  const [matrixError, setMatrixError] = useState("");
  const [build, setBuild] = useState(null);
  const [savedBuilds, setSavedBuilds] = useState(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.warn("Failed to load saved builds", err);
      return [];
    }
  });
  const [pendingTier, setPendingTier] = useState(null);
  const [pendingSelections, setPendingSelections] = useState([]);
  const [customNews, setCustomNews] = useState([]);
  const [customNewsError, setCustomNewsError] = useState("");

  useEffect(() => {
    fetch("pc_build_matrix_normalized.json")
      .then((res) => res.json())
      .then(setMatrix)
      .catch((err) => {
        console.error("Failed to load matrix", err);
        setMatrixError("Unable to load use case matrix. Please refresh.");
      });
  }, []);

  useEffect(() => {
    fetch("custom_news.json")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCustomNews(data);
        else throw new Error("Unexpected news format");
      })
      .catch((err) => {
        console.error("Failed to load custom news", err);
        setCustomNewsError("Unable to load custom news feed.");
      });
  }, []);

  useEffect(() => {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedBuilds));
  }, [savedBuilds]);

  const handleGenerate = (useCaseInput, tierId) => {
    const list = (Array.isArray(useCaseInput) ? useCaseInput : [useCaseInput]).filter(Boolean);
    const generated = generateCombinedBuild(matrix, list, tierId);
    if (!generated) return;
    setBuild(generated);
    navigate(routes.BUILD);
  };

  const openUseCasePicker = (tierId) => {
    setPendingTier(tierId);
    setPendingSelections([]);
  };

  const closeUseCasePicker = () => setPendingTier(null);

  const togglePendingSelection = (slug) => {
    setPendingSelections((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const confirmPendingSelection = () => {
    if (!pendingTier || !pendingSelections.length) return;
    handleGenerate(pendingSelections, pendingTier);
    setPendingTier(null);
    setPendingSelections([]);
  };

  const handleSaveBuild = (name) => {
    if (!build) return;
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      createdAt: new Date().toISOString(),
      build,
    };
    setSavedBuilds((prev) => [...prev, entry]);
  };

  const deleteSavedBuild = (id) => {
    setSavedBuilds((prev) => prev.filter((item) => item.id !== id));
  };

  const loadSavedBuild = (entry) => {
    setBuild(entry.build);
    navigate(routes.BUILD);
  };

  const catalogList = useMemo(() => flattenCatalog(matrix), [matrix]);

  const scrollToGuides = () => {
    const el = document.getElementById("featured-guides");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const routeContent = () => {
    if (hash.startsWith(routes.BUILD) && build) {
      return <BuildResult build={build} onBack={() => navigate(routes.PLANNER)} onSave={handleSaveBuild} />;
    }
    if (hash === routes.USE_CASES)
      return <UseCaseGrid matrix={matrix} onSelect={(tier, useCase) => handleGenerate([useCase], tier)} />;
    if (hash === routes.COMPONENTS) return <ComponentsTable components={catalogList} />;
    if (hash === routes.PLANNER)
      return <UseCasePlanner matrix={matrix} onBuild={(useCase, tier) => handleGenerate([useCase], tier)} />;
    if (hash === routes.NEWS) return <News articles={newsArticles} />;
    if (hash === routes.CUSTOM_NEWS)
      return customNewsError ? (
        <div className="card" style={{ borderColor: "#ef4444", color: "#ef4444" }}>{customNewsError}</div>
      ) : (
        <CustomNews articles={customNews} />
      );
    if (hash === routes.SAVED) return <SavedBuilds builds={savedBuilds} onDelete={deleteSavedBuild} onLoad={loadSavedBuild} />;
    return <Home onJumpToGuides={scrollToGuides} onPickTier={(tier) => openUseCasePicker(tier)} />;
  };

  return (
    <>
      <Nav current={hash} onNav={navigate} />
      <div className="shell">
        {matrixError && <div className="card" style={{ borderColor: "#ef4444", color: "#ef4444" }}>{matrixError}</div>}
        {routeContent()}
      </div>
      <UseCaseModal
        open={!!pendingTier}
        matrix={matrix}
        tier={pendingTier}
        selected={pendingSelections}
        onToggle={togglePendingSelection}
        onConfirm={confirmPendingSelection}
        onClose={() => {
          setPendingTier(null);
          setPendingSelections([]);
        }}
      />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);

