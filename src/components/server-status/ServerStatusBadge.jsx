import { useEffect, useState } from "react";
import clsx from "clsx";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { getAppUrls } from "../const/urls";
import { describeStatus } from "./status";
import styles from "./ServerStatusBadge.module.css";

const REFRESH_MS = 60_000;
const TIMEOUT_MS = 5_000;

async function fetchStatus(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default function ServerStatusBadge() {
  const { siteConfig } = useDocusaurusContext();
  const { serverStatusUrl } = getAppUrls(siteConfig.customFields);
  const [data, setData] = useState(undefined);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      if (document.hidden) return;
      const status = await fetchStatus(serverStatusUrl);
      if (active) setData(status);
    };
    refresh();
    const timer = setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [serverStatusUrl]);

  const { kind, label, detail } = describeStatus(data);

  return (
    <p className={styles.wrapper}>
      <span
        className={clsx(styles.badge, styles[kind])}
        role="status"
        aria-label="Status serwera"
      >
        <span className={styles.dot} aria-hidden="true" />
        <strong className={styles.label}>{label}</strong>
        {detail && <span className={styles.detail}>{detail}</span>}
      </span>
    </p>
  );
}
