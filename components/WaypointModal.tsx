import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { X } from 'lucide-react-native';

interface WaypointModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (name: string, notes: string) => void;
  coordinate?: { latitude: number; longitude: number };
}

export default function WaypointModal({
  visible,
  onClose,
  onSave,
  coordinate,
}: WaypointModalProps) {
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    if (name.trim()) {
      onSave(name, notes);
      setName('');
      setNotes('');
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          <View style={styles.modal}>
            <View style={styles.header}>
              <Text style={styles.title}>NEW WAYPOINT</Text>
              <TouchableOpacity onPress={onClose}>
                <X size={24} color="#7a8f7e" />
              </TouchableOpacity>
            </View>

            {coordinate && (
              <Text style={styles.coordinates}>
                {coordinate.latitude.toFixed(6)}, {coordinate.longitude.toFixed(6)}
              </Text>
            )}

            <TextInput
              style={styles.input}
              placeholder="Waypoint name"
              placeholderTextColor="#7a8f7e"
              value={name}
              onChangeText={setName}
              autoFocus
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Notes (optional)"
              placeholderTextColor="#7a8f7e"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
            />

            <View style={styles.buttons}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={onClose}
              >
                <Text style={styles.cancelText}>CANCEL</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleSave}
              >
                <Text style={styles.saveText}>SAVE</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(26, 31, 46, 0.9)',
  },
  container: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modal: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#1a1f2e',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.3)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00e5ff',
    letterSpacing: 1,
    fontFamily: 'monospace',
  },
  coordinates: {
    fontSize: 12,
    color: '#7a8f7e',
    marginBottom: 16,
    fontFamily: 'monospace',
  },
  input: {
    backgroundColor: '#242b3a',
    borderRadius: 8,
    padding: 16,
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#38414f',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#38414f',
  },
  saveButton: {
    backgroundColor: '#00e5ff',
  },
  cancelText: {
    color: '#7a8f7e',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
    fontFamily: 'monospace',
  },
  saveText: {
    color: '#1a1f2e',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
    fontFamily: 'monospace',
  },
});
