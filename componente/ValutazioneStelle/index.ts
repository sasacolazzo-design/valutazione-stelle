import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class ValutazioneStelle
  implements ComponentFramework.StandardControl<IInputs, IOutputs> {

  private valore = 0;
  private stelle: HTMLButtonElement[] = [];

  // Crea le 5 stelle
  public init(
    context: ComponentFramework.Context<IInputs>,
    notifyOutputChanged: () => void,
    state: ComponentFramework.Dictionary,
    container: HTMLDivElement
  ): void {
    for (let i = 1; i <= 5; i++) {
      const stella = document.createElement("button");
      stella.type = "button";
      stella.setAttribute("aria-label", `Voto ${i} su 5`);
      stella.style.cssText =
        "font-size:32px;border:none;background:none;cursor:pointer;color:#b86e00";

      stella.addEventListener("click", () => {
        this.valore = this.valore === i ? 0 : i;
        this.disegna();
        notifyOutputChanged(); // avvisa l'app
      });

      this.stelle.push(stella);
      container.appendChild(stella);
    }
  }

  // Parte quando cambiano i dati
  public updateView(context: ComponentFramework.Context<IInputs>): void {
    this.valore = context.parameters.valore.raw ?? 0;
    this.disegna();
  }

  // Restituisce il voto all'app
  public getOutputs(): IOutputs {
    return { valore: this.valore };
  }

  public destroy(): void {
    this.stelle = [];
  }

  private disegna(): void {
    this.stelle.forEach((stella, indice) => {
      stella.textContent = indice < this.valore ? "★" : "☆";
    });
  }
}