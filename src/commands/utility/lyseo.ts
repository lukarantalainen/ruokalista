import { SlashCommandBuilder } from "discord.js";
import type { Interaction } from "discord.js";
import { getMenuDayString, getToday } from "../../lyseo/jamix.js";
import { buildEmbed, Day } from "../../lyseo/buttons.js";
import { getDate, getImage } from "../../utils.js";

export const data = new SlashCommandBuilder().setName('lyseo').setDescription('Lyseon ruokalista.');
export async function execute(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const dateObj = getDate();
  const day = (dateObj.getDay() + 6) % 7;
  const menu = await getMenuDayString(day);
  const embed = await buildEmbed(menu);

  const response = await getImage("kanakeitto");
    const data = await response.json();
    const firstImage = data.results[0];
    console.log(firstImage);
  
    const thumbnailUrl = firstImage.thumbnail.src;
    const originalUrl = firstImage.properties.url;
  
    console.log(thumbnailUrl);
    console.log(originalUrl);

  embed.setImage(thumbnailUrl);

  const buttons = Day.buildButtons(dateObj);

  // console.log({
  //   command: interaction.commandName,
  //   replied: interaction.replied,
  //   deferred: interaction.deferred,
  // });

  await interaction.reply({ embeds: [embed], components: [buttons] });
}






