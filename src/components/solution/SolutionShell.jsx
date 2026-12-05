import SolutionEffects from "./SolutionEffects";
import "./styles";

export default function SolutionShell({ sub = false, children }) {
  return (
    <div id="bts-root" className={sub ? "bts bts--sub" : "bts"}>
      <main>{children}</main>
      <SolutionEffects />
    </div>
  );
}
