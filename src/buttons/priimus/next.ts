import type { ButtonInteraction } from "discord.js";
import { getMenuDay } from "../../priimus/priimus.js";
import { getDateFromString, getDayFromButton } from "../../utils.js";
import { buildEmbed, Next } from "../../priimus/buttons.js";

export const name = Next.name;
export async function execute(interaction: ButtonInteraction) {
  const day = getDayFromButton(interaction.customId);

  const menu = await getMenuDay(day);
  const embed = await buildEmbed(menu);
  const dateObj = getDateFromString(interaction.customId);
  const buttons = Next.updateButtons(dateObj);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}
