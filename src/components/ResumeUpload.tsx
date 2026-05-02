import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { UploadCloud, FileText, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function ResumeUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!file) return;
    setIsAnalyzing(true);
    
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 2000)),
      {
        loading: "Parsing and analyzing resume...",
        success: () => {
          setIsAnalyzing(false);
          document.getElementById("ai-match")?.scrollIntoView({ behavior: "smooth" });
          return "Resume analyzed successfully! Check out your matches.";
        },
        error: () => {
          setIsAnalyzing(false);
          return "Failed to analyze resume.";
        },
      }
    );
  };

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) {
      setFile(accepted[0]);
      if (fileUrl) URL.revokeObjectURL(fileUrl);
      setFileUrl(URL.createObjectURL(accepted[0]));
    }
  }, [fileUrl]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    maxFiles: 1,
  });

  return (
    <section id="resume" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Upload your <span className="gradient-text">resume</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Drop your CV here. We'll analyze it and find your perfect match in seconds.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          {...(getRootProps() as object)}
          className={`glass rounded-3xl p-10 sm:p-16 text-center cursor-pointer transition-all border-2 border-dashed ${
            isDragActive
              ? "border-primary bg-primary/5 scale-[1.02]"
              : "border-border hover:border-primary/50"
          }`}
        >
          <input {...getInputProps()} />

          {file ? (
            <div className="flex flex-col items-center gap-4">
              <div className="size-16 rounded-2xl bg-success/15 flex items-center justify-center">
                <CheckCircle2 className="size-8 text-success" />
              </div>
              <div>
                <div className="font-semibold text-lg flex items-center gap-2 justify-center">
                  <FileText className="size-4" /> {file.name}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {(file.size / 1024).toFixed(1)} KB · Ready to analyze
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="size-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow"
              >
                <UploadCloud className="size-8 text-primary-foreground" />
              </motion.div>
              <div>
                <div className="font-semibold text-xl">Upload Resume (PDF/DOCX)</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Drag & drop or click to browse
                </div>
              </div>
            </div>
          )}
        </motion.div>

        <div className="flex justify-center gap-4 mt-6">
          <Button 
            variant="hero" 
            size="xl" 
            disabled={!file || isAnalyzing}
            onClick={handleAnalyze}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Analyze Resume"
            )}
          </Button>

          {fileUrl && (
            <Button
              variant="outline"
              size="xl"
              onClick={() => window.open(fileUrl, "_blank")}
              className="glass"
            >
              <FileText className="mr-2 size-4" />
              View Resume
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
