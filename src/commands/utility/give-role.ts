import { PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import type { Interaction } from "discord.js";
import { checkBotPermissions } from "../../utils.js";

export const data = new SlashCommandBuilder()
  .setName("give-role")
  .setDescription("Give a role to a member")
  .addUserOption((option) => option
    .setName("user")
    .setDescription("The user you want to give the role to")
    .setRequired(true))
  .addRoleOption((option) => option
    .setName("role")
    .setDescription("The role you are giving")
    .setRequired(true));
export async function execute(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const canGiveRole = await checkBotPermissions(interaction.client, interaction.guildId || "", PermissionFlagsBits.ManageRoles);
  if (!canGiveRole) {
    interaction.reply("No permissions to give a role.");
    return;
  }

  const guild = interaction.guild;
  if (!guild) {
    throw new Error("Guild not found.");
  }

  const APIRole = interaction.options.getRole("role");
  if (!APIRole) {
    throw new Error("Role not found.");
  }
  const role = await guild.roles.fetch(APIRole.id);
  if (!role) {
    throw new Error("Role not found.");
  }

  const user = interaction.options.getUser("user");
  if (!user) {
    return;
  }
  const member = await guild.members.fetch(user.id);
  if (!member) {
    throw new Error("Member not found.");
  }

  const botMember = guild.members.me ?? (await guild.members.fetchMe());
  if (role.position >= botMember.roles.highest.position) {
    throw new Error("Cannot assign a role that is higher than or equal to the bot's highest role.");
  }

  member.roles.add(role);
  interaction.reply(`Added role ${role} to member ${member}`);
  console.log(`Added role "${role.name}" to member "${member.displayName}"`);
}
