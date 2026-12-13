import { ButtonInteraction } from "discord.js";
import { getMenuDayString } from "../../lyseo/jamix.js";
import { getDayFromButton, getDateFromString } from "../../utils.js";
import { buildEmbed, Day } from "../../lyseo/buttons.js";

export const name = Day.name;
export async function execute(interaction: ButtonInteraction) {
  const date = getDateFromString(interaction.customId);
  const today = getDayFromButton(interaction.customId);

  const menu = await getMenuDayString(today);
  const embed = await buildEmbed(menu);
  const buttons = Day.buildButtons(date);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}


