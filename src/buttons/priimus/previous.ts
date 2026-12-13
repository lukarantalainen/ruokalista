import type { ButtonInteraction } from "discord.js";
import { getMenuDay } from "../../priimus/priimus.js";
import { getDateFromString, getDayFromButton } from "../../utils.js";
import { buildEmbed, Previous } from "../../priimus/buttons.js";

export const name = Previous.name;
export async function execute(interaction: ButtonInteraction) {
  let date = getDayFromButton(interaction.customId);

  const menu = await getMenuDay(date);
  const embed = await buildEmbed(menu);
  const dateObj = getDateFromString(interaction.customId);
  const buttons = Previous.updateButtons(dateObj);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}
