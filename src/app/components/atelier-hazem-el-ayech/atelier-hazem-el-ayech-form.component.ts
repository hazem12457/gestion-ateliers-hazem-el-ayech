import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AtelierHazemElAyechService, Atelier } from '../../services/atelier-hazem-el-ayech.service';

@Component({
  selector: 'app-atelier-hazem-el-ayech-form',
  templateUrl: './atelier-hazem-el-ayech-form.component.html',
  styleUrls: ['./atelier-hazem-el-ayech-form.component.css']
})
export class AtelierHazemElAyechFormComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  error: string | null = null;
  isEditMode = false;
  atelierId: number | null = null;
  submitButtonText = 'Créer';

  constructor(
    private fb: FormBuilder,
    private atelierService: AtelierHazemElAyechService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initForm();
    
    this.route.params.subscribe(params => {
      if (params['id'] && params['id'] !== 'new') {
        this.isEditMode = true;
        this.atelierId = params['id'];
        this.submitButtonText = 'Mettre à jour';
        this.loadAtelier(params['id']);
      }
    });
  }

  initForm(): void {
    this.form = this.fb.group({
      nom: ['', [
        Validators.required,
        Validators.minLength(5)
      ]],
      emailFormateur: ['', [
        Validators.required,
        Validators.email
      ]],
      nbrParticipant: ['', [
        Validators.required,
        Validators.min(16)
      ]],
      statut: [true]
    });
  }

  loadAtelier(id: number): void {
    this.loading = true;
    this.atelierService.getById(id).subscribe({
      next: (response: any) => {
        const atelier = response.atelier || response;
        this.form.patchValue({
          nom: atelier.nom,
          emailFormateur: atelier.emailFormateur,
          nbrParticipant: atelier.nbrParticipant,
          statut: atelier.statut || true
        });
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Erreur lors du chargement de l\'atelier';
        console.error(err);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.error = 'Veuillez corriger les erreurs du formulaire';
      return;
    }

    this.loading = true;
    this.error = null;

    const formData: Atelier = this.form.value;

    const request = this.isEditMode && this.atelierId
      ? this.atelierService.update(this.atelierId, formData)
      : this.atelierService.create(formData);

    request.subscribe({
      next: () => {
        this.router.navigate(['/ateliers-hazem-el-ayech']);
      },
      error: (err: any) => {
        this.error = this.isEditMode 
          ? 'Erreur lors de la mise à jour' 
          : 'Erreur lors de la création';
        console.error(err);
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/ateliers-hazem-el-ayech']);
  }

  get nomControl() {
    return this.form.get('nom');
  }

  get emailFormateur() {
    return this.form.get('emailFormateur');
  }

  get nbrParticipant() {
    return this.form.get('nbrParticipant');
  }
}
