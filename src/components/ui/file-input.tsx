'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { UploadCloud } from 'lucide-react';

interface FileInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  fileName?: string | null;
  description?: string;
}

const FileInput = React.forwardRef<HTMLInputElement, FileInputProps>(
  ({ className, onChange, fileName: controlledFileName, description, ...props }, ref) => {
    const [internalFileName, setInternalFileName] = React.useState<string | null>(null);
    const id = React.useId();
    
    const fileName = controlledFileName !== undefined ? controlledFileName : internalFileName;

    const handleInternalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      // Only update internal state if not controlled
      if (controlledFileName === undefined) {
        setInternalFileName(file ? file.name : null);
      }
      if (onChange) {
        onChange(e);
      }
    };

    return (
      <div className="w-full">
        <Label htmlFor={id} className="cursor-pointer w-full">
          <div
            className={cn(
              'flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg bg-background hover:bg-muted transition-colors',
              className
            )}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
              <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
              {fileName ? (
                <p className="text-sm font-semibold text-primary truncate">{fileName}</p>
              ) : (
                <>
                  <p className="mb-1 text-sm text-muted-foreground">
                    <span className="font-semibold">Klik untuk memilih file</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{description || 'Semua jenis file'}</p>
                </>
              )}
            </div>
            <Input
              id={id}
              type="file"
              className="hidden"
              onChange={handleInternalChange}
              ref={ref}
              {...props}
            />
          </div>
        </Label>
      </div>
    );
  }
);
FileInput.displayName = 'FileInput';

export { FileInput };
