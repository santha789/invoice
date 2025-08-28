'use client';
import React, { useEffect, useState } from "react";
import { Box, TextField, Button, CircularProgress } from "@mui/material";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

type BillingSettings = {
  id: number;
  billing_day: number;
  due_day: number;
  last_generated: string | null;
};

const BillingSettingsForm = () => {
  const supabase = createClientComponentClient();
  const [settings, setSettings] = useState<BillingSettings | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Ambil data settings
  const fetchSettings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("billing_settings")
      .select("*")
      .order("id", { ascending: true })
      .limit(1)
      .single();

    if (error) {
      console.error("Error fetching settings:", error.message);
    } else {
      setSettings(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Update settings
  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);

    const { error } = await supabase
      .from("billing_settings")
      .update({
        billing_day: settings.billing_day,
        due_day: settings.due_day,
      })
      .eq("id", settings.id);

    if (error) {
      console.error("Error saving settings:", error.message);
    } else {
      alert("Billing settings updated!");
    }
    setSaving(false);
  };

  if (loading) return <CircularProgress />;

  return (
    <Box sx={{ maxWidth: 400, p: 2 }}>
      {settings && (
        <>
          <TextField
            label="Billing Day"
            type="number"
            fullWidth
            sx={{ mb: 2 }}
            value={settings.billing_day}
            onChange={(e) =>
              setSettings({ ...settings, billing_day: Number(e.target.value) })
            }
          />
          <TextField
            label="Due Day"
            type="number"
            fullWidth
            sx={{ mb: 2 }}
            value={settings.due_day}
            onChange={(e) =>
              setSettings({ ...settings, due_day: Number(e.target.value) })
            }
          />
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save"}
          </Button>
        </>
      )}
    </Box>
  );
};

export default BillingSettingsForm;
