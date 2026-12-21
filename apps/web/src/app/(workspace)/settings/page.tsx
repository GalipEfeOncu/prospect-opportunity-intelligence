import { cookies } from "next/headers";
import { saveTheme } from "../../actions";
import { requireDemoWorkspace } from "../../../server/workspace-data";

export const metadata = { title: "Ayarlar" };

export default async function Settings() {
  const [workspace, jar] = await Promise.all([
    requireDemoWorkspace(),
    cookies(),
  ]);
  const theme = jar.get("prospect-theme")?.value ?? "system";
  return (
    <>
      <div className="page-title">
        <h1>Ayarlar</h1>
      </div>
      <section className="panel settings-panel">
        <h2>Görünüm ve dil</h2>
        <form action={saveTheme} className="settings-form">
          <label className="field">
            <span>Tema</span>
            <select name="theme" defaultValue={theme}>
              <option value="system">Sistem</option>
              <option value="light">Açık</option>
              <option value="dark">Koyu</option>
            </select>
          </label>
          <button type="submit">Temayı kaydet</button>
        </form>
        <dl className="facts">
          <div>
            <dt>Arayüz dili</dt>
            <dd>Türkçe</dd>
          </div>
          <div>
            <dt>Çalışma alanı</dt>
            <dd>{workspace.name}</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
