import { ButtonInteraction } from "discord.js";
import { getMenuWeekString } from "../../lyseo/jamix.js";
import { buildEmbed, Week } from "../../lyseo/buttons.js";

export const name = Week.name;
export async function execute(interaction: ButtonInteraction) {
  const menu = await getMenuWeekString();
  const embed = await buildEmbed(menu);
  const buttons = await Week.buildButtons();
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}
