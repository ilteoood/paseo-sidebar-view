import { useState } from "react";
import { Modal as NativeModal, Pressable, Text, View } from "react-native";
import type { PluginSidebarViewProps } from "@getpaseo/plugin/client";
import { Modal, TextInput } from "@getpaseo/plugin/client/ui";
import {
  dialogBackdrop,
  dialogButton,
  dialogButtonWash,
  dialogCard,
  dialogOverlay,
  dialogTitle,
  hoverTint,
  pressedTint,
} from "./sidebar-styles.ts";
import type { ActionPressState } from "./menu.tsx";

function DialogButton({
  label,
  labelColor,
  background,
  onPress,
}: {
  label: string;
  labelColor: string;
  background?: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{ ...dialogButton, cursor: "pointer", backgroundColor: background }}
    >
      {({ hovered, pressed }: ActionPressState) => (
        <>
          <View
            style={[
              dialogButtonWash,
              {
                backgroundColor: pressed ? pressedTint : hovered ? hoverTint : "transparent",
              },
            ]}
          />
          <Text style={{ fontSize: 14, color: labelColor }}>{label}</Text>
        </>
      )}
    </Pressable>
  );
}

function DialogFooter({
  confirmLabel,
  confirmColor,
  view,
  onCancel,
  onConfirm,
}: {
  confirmLabel: string;
  confirmColor: string;
  view: PluginSidebarViewProps;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const { colors } = view.theme;
  return (
    <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 8 }}>
      <DialogButton
        label="Cancel"
        labelColor={colors.foregroundMuted}
        onPress={onCancel}
      />
      <DialogButton
        label={confirmLabel}
        labelColor={confirmColor}
        background={colors.surface2}
        onPress={onConfirm}
      />
    </View>
  );
}

export function RenameForm({
  initialName,
  view,
  onCancel,
  onSubmit,
}: {
  initialName: string;
  view: PluginSidebarViewProps;
  onCancel: () => void;
  onSubmit: (name: string) => void;
}) {
  const { colors } = view.theme;
  const [draft, setDraft] = useState(initialName);
  const submit = () => onSubmit(draft);
  return (
    <Modal.Content contentContainerStyle={{ gap: 12 }}>
      <TextInput
        accessibilityLabel="Workspace name"
        placeholder="Workspace name"
        placeholderTextColor={colors.foregroundMuted}
        value={draft}
        onChangeText={setDraft}
        onSubmitEditing={submit}
        autoFocus
        style={{
          borderWidth: 1,
          borderRadius: 6,
          paddingHorizontal: 10,
          paddingVertical: 8,
          borderColor: colors.border,
          color: colors.foreground,
        }}
      />
      <DialogFooter
        confirmLabel="Rename"
        confirmColor={colors.foreground}
        view={view}
        onCancel={onCancel}
        onConfirm={submit}
      />
    </Modal.Content>
  );
}

export function RemoveProjectDialog({
  projectName,
  view,
  onCancel,
  onConfirm,
}: {
  projectName: string;
  view: PluginSidebarViewProps;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const { colors } = view.theme;
  return (
    <NativeModal
      transparent
      visible
      animationType="fade"
      statusBarTranslucent
      supportedOrientations={[
        "portrait",
        "portrait-upside-down",
        "landscape",
        "landscape-left",
        "landscape-right",
      ]}
      onRequestClose={onCancel}
    >
      <View style={dialogOverlay}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close the dialog"
          onPress={onCancel}
          style={dialogBackdrop}
        />
        <View style={[dialogCard, { backgroundColor: colors.surface1, borderColor: colors.border }]}>
          <Text
            accessibilityRole="header"
            style={[dialogTitle, { color: colors.foreground }]}
          >
            Remove project?
          </Text>
          <Text style={{ fontSize: 14, color: colors.foreground }}>{projectName}</Text>
          <Text style={{ fontSize: 13, color: colors.foregroundMuted }}>
            This removes the project and every workspace in it.
          </Text>
          <DialogFooter
            confirmLabel="Remove"
            confirmColor={colors.statusDanger}
            view={view}
            onCancel={onCancel}
            onConfirm={onConfirm}
          />
        </View>
      </View>
    </NativeModal>
  );
}
