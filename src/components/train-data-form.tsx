import { useState } from 'react';
import { ScrollView, View, type KeyboardTypeOptions } from 'react-native';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { KeyboardAvoidingView } from '@/components/ui/keyboard-avoiding-view';
import { Text } from '@/components/ui/text';
import { useSaveTrainData } from '@/hooks/use-save-train-data';
import type { TrainData } from '@/hooks/use-train-data';

const GRAMS_PER_KILOGRAM = 1000;

function numberField(message: string, schema: z.ZodNumber) {
  return z
    .string()
    .trim()
    .min(1, message)
    .transform((value) => Number(value.replace(',', '.')))
    .pipe(schema);
}

function rangeField(message: string, { min, max }: { min: number; max: number }) {
  return numberField(message, z.number(message).min(min, message).max(max, message));
}

function integerField(message: string, { min, max }: { min: number; max: number }) {
  return numberField(message, z.number(message).int(message).min(min, message).max(max, message));
}

const trainDataFormSchema = z.object({
  weight: rangeField('Informe um peso entre 20 e 400 kg.', { min: 20, max: 400 }),
  height: integerField('Informe uma altura entre 100 e 250 cm.', { min: 100, max: 250 }),
  age: integerField('Informe uma idade entre 10 e 120 anos.', { min: 10, max: 120 }),
  bodyFat: integerField('Informe um percentual inteiro entre 0 e 100.', { min: 0, max: 100 }),
});

type FormValues = z.input<typeof trainDataFormSchema>;
type FieldName = keyof FormValues;

const FIELDS: { name: FieldName; label: string; keyboardType: KeyboardTypeOptions }[] = [
  { name: 'weight', label: 'Peso (kg)', keyboardType: 'decimal-pad' },
  { name: 'height', label: 'Altura (cm)', keyboardType: 'number-pad' },
  { name: 'age', label: 'Idade (anos)', keyboardType: 'number-pad' },
  { name: 'bodyFat', label: 'Gordura corporal (%)', keyboardType: 'number-pad' },
];

function getInitialValues(trainData: TrainData | null): FormValues {
  if (!trainData) {
    return { weight: '', height: '', age: '', bodyFat: '' };
  }

  return {
    weight: String(trainData.weightInGrams / GRAMS_PER_KILOGRAM).replace('.', ','),
    height: String(trainData.heightInCentimeters),
    age: String(trainData.age),
    bodyFat: String(trainData.bodyFatPercentage),
  };
}

type TrainDataFormProps = { trainData: TrainData | null; onSaved: () => void };

function TrainDataForm({ trainData, onSaved }: TrainDataFormProps) {
  const [values, setValues] = useState(() => getInitialValues(trainData));
  const [errors, setErrors] = useState<Partial<Record<FieldName, string[]>>>({});
  const { mutate, isPending, isError } = useSaveTrainData();

  const changeValue = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = () => {
    const result = trainDataFormSchema.safeParse(values);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    const { weight, height, age, bodyFat } = result.data;

    mutate(
      {
        weightInGrams: Math.round(weight * GRAMS_PER_KILOGRAM),
        heightInCentimeters: height,
        age,
        bodyFatPercentage: bodyFat,
      },
      { onSuccess: onSaved },
    );
  };

  return (
    <KeyboardAvoidingView className="flex-1">
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-5 px-5 pt-5 pb-safe-offset-5"
      >
        {FIELDS.map(({ name, label, keyboardType }) => (
          <View key={name} className="gap-2">
            <Text className="font-sans-medium">{label}</Text>
            <Input
              accessibilityLabel={label}
              keyboardType={keyboardType}
              value={values[name]}
              onChangeText={(value) => changeValue(name, value)}
            />
            {errors[name] && (
              <Text accessibilityRole="alert" className="text-xs text-destructive">
                {errors[name][0]}
              </Text>
            )}
          </View>
        ))}
        {isError && (
          <Text accessibilityRole="alert" className="text-center text-destructive">
            Não foi possível salvar. Verifique sua conexão e tente novamente.
          </Text>
        )}
        <Button disabled={isPending} onPress={submit}>
          <Text>{isPending ? 'Salvando...' : 'Salvar'}</Text>
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export { TrainDataForm };
