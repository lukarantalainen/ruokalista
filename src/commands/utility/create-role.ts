import { PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import type { Interaction } from "discord.js";
import { checkBotPermissions } from "../../utils.js";

export const data = new SlashCommandBuilder()
  .setName("create-role")
  .setDescription("Create a new role")
  .addStringOption((option) => option
    .setName("name")
    .setDescription("The name for the role"))
  .addStringOption((option) => option
    .setName("color")
    .setDescription("The color for the role"));
export async function execute(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;
  
  const canCreateRole = await checkBotPermissions(interaction.client, interaction.guildId || "", PermissionFlagsBits.ManageRoles);
  if (!canCreateRole) {
    interaction.reply("No permissions to give a role.");
    return;
  }

  const name = interaction.options.getString("name");
  if (!name) {
    throw new Error("The role has no name.");
  }
  const color = interaction.options.getString("color") || "ffffff";

  const guild = interaction.guild;
  if (!guild) {
    throw new Error("Guild not found.");
  }
  guild.roles.create({
    name: name,
    colors: {
      primaryColor: `#${color}`,
    }
  })

  interaction.reply(`Created role @${name}`);
  console.log(`Created role @${name}`);
}
