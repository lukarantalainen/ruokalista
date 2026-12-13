import { ButtonStyle, type ButtonInteraction } from "discord.js";
import { getWeek } from "../../priimus/priimus.js";
import { Button } from "../../types/button.js";
import { buildEmbed, Refresh, Week } from "../../priimus/buttons.js";

export const name = Refresh.name;
export async function execute(interaction: ButtonInteraction) {
  const menu = await getWeek();
  const embed = await buildEmbed(menu);
  const buttons = Week.buildButtons();
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}

export function createButton(): Button {
  return new Button(name).setLabel("Päivitä").setStyle(ButtonStyle.Secondary);
}
