"use strict";

const PCMGProfiles = (() => {
  const configKey = "pcmg_profiles_v1";
  const ids = ["p1", "p2", "p3", "p4"];
  const names = ["Felipe", "Caio", "Amanda", "Bianca"];

  function create(storage) {
    let active = null;
    function read() {
      const raw = storage.getItem(configKey);
      if (raw === null) return null;
      const config = JSON.parse(raw);
      if (!config || config.version !== 1 || !ids.includes(config.legacyOwner) ||
          !Array.isArray(config.profiles) || config.profiles.length !== ids.length ||
          !config.profiles.every((profile, index) => profile && profile.id === ids[index] &&
            typeof profile.name === "string" && profile.name.trim().length > 0 && profile.name.length <= 40)) {
        throw new Error("Configuração de perfis inválida");
      }
      return config;
    }
    function defaults() {
      return ids.map((id, index) => ({id, name: names[index]}));
    }
    return {
      hasProfiles() {
        return read() !== null;
      },
      list() {
        return (read()?.profiles || defaults()).map(profile => ({...profile}));
      },
      select(id, name) {
        if (!ids.includes(id) || typeof name !== "string" || !name.trim() || name.trim().length > 40) {
          throw new Error("Informe um nome com até 40 caracteres.");
        }
        const config = read() || {version: 1, legacyOwner: id, profiles: defaults()};
        config.profiles.find(profile => profile.id === id).name = name.trim();
        storage.setItem(configKey, JSON.stringify(config));
        active = {id, name: name.trim(), legacyOwner: config.legacyOwner};
        return {...active};
      },
      current() {
        return active ? {...active} : null;
      },
      clearSelection() {
        active = null;
      },
      key(base) {
        if (!active) throw new Error("Selecione um perfil antes de estudar.");
        return active.id === active.legacyOwner ? base : `${base}::profile:${active.id}`;
      }
    };
  }
  return {create};
})();

if (typeof module !== "undefined" && module.exports) module.exports = PCMGProfiles;
