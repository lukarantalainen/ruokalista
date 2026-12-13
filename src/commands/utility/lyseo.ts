import { SlashCommandBuilder } from "discord.js";
import type { Interaction } from "discord.js";
import { getMenuDayString, getToday } from "../../lyseo/jamix.js";
import { buildEmbed, Day } from "../../lyseo/buttons.js";
import { getDate } from "../../utils.js";

export const data = new SlashCommandBuilder().setName('lyseo').setDescription('Lyseon ruokalista.');
export async function execute(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;
  const today = getToday();
  const menu = await getMenuDayString(today);
  const embed = buildEmbed(menu);
  const dateObj = getDate();
  const buttons = Day.buildButtons(dateObj);

  // console.log({
  //   command: interaction.commandName,
  //   replied: interaction.replied,
  //   deferred: interaction.deferred,
  // });

  await interaction.reply({ embeds: [embed], components: [buttons] });
}






